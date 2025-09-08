import React, {useEffect, useRef, useState} from 'react';
import 'ol/ol.css';
import Map from 'ol/Map';
import View from 'ol/View';
import {Tile as TileLayer} from 'ol/layer';
import {OSM} from 'ol/source';
import {fromLonLat} from 'ol/proj';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import GeoJSON from 'ol/format/GeoJSON';
import Overlay from 'ol/Overlay';
import {Icon, Style} from 'ol/style';
import ParkingPopup from "./ParkingPopup.jsx";
import ParkingSidebar from "./Sidebar.jsx";
import WMSLayerToggle from './WMSLayerToogle.jsx';
import ImageLayer from 'ol/layer/Image';
import ImageWMS from 'ol/source/ImageWMS';
import '../style/Map.css';
import '../index.css';
import axios from 'axios';


const MapView = () => {
  //useRef : DOM에 접근할 수 있도록 해주는 리액트 훅을 의미
  //리액트 훅은 함수형 컴포넌트에서 state와 생명주기 기능을 연동할 수 있게 해주는 함수
  const mapRef = useRef(null);

  const popupRef = useRef(null);

  //map 객체 저장
  const mapInstance = useRef(null);

  //useState - 상태관리 : 컴포넌트 안에서 값을 기억하게 해주는 리액트 상태 저장소
  //state 사용- 주차장 정보 저장
  //초기값 null, 클릭시 값이 바뀜
  // const [selected, setSelected] = useState(null);

  //주차장 목록 클릭
  const [selectedParkingId, setSelectedParkingId] = useState(null);

  //팝업 표시 - 목록클릭시와 마우스 올렸을때로 구분
  const [clickedFeature, setClickedFeature] = useState(null);
  const [hoveredFeature, setHoveredFeature] = useState(null);

  const [parkingList, setParkingList] = useState([]);
  const [parkingLayer, setParkingLayer] = useState(null);

  //db 레이어 정보
  const [dbLayers, setDbLayers] = useState([]);
  const [visibleLayers, setVisibleLayers] = useState({});

  //wms 레이어
  const createWMSLayer = (layerName, visible) => new ImageLayer({
    source: new ImageWMS({
      url: 'http://localhost:8080/geoserver/ust21/wms',
      params: {LAYERS: layerName, TILED: true},
      serverType: 'geoserver',
      ratio: 1,
    }), visible,
  });


  //주차장 목록 클릭시 이동하게 하는 함수
  const moveTo = (coords, zoom = 17) => {
    mapInstance.current?.getView().animate({center: coords, zoom, duration: 500});
  };


  //toggle
  const handleLayerToggle = (id, checked) => {
    //스프레드 연산자 - 객체나 배열을 복사/확장
    setVisibleLayers(prev => ({...prev, [id]: checked}));
    mapInstance.current?.wmsLayers?.[id]?.setVisible(checked);
    if (id === 'layer4' && parkingLayer) parkingLayer.setVisible(checked);
  };

  const handleSelect = (parking) => {
    setClickedFeature(parking);
    setSelectedParkingId(parking.id);
    moveTo(parking.coords, 17);
  };

  //db정보 가져오기
  //axios - http 요청을 보내기 위해 사용하는 자바스크립트 라이브러리, 자동 json 변환
  //then - catch - finally 방식 : Promise 반환, 성공/실패 관계없이 항상 마지막에 실행됨
  //비동기방식
  useEffect(() => {

    axios.get('http://localhost:8090/api/layers')
      .then((res) => {
        setDbLayers(res.data);

        const initialVisibility = {};
        res.data.forEach((_, index) => {
          initialVisibility[`layer${index + 1}`] = true;
        });
        setVisibleLayers(initialVisibility);
      })
      .catch((err) => console.error('레이어 정보 로드 실패', err));


  }, []);


//useEffect - 사이드 효과 관리 : 컴포넌트가 렌더링된 후 특정 작업을 실행할 때 사용, 의존성 배열이 []면 처음 한번만 실행됨
//useEffect : 화면에 처음 렌더링 될때 실행되는 함수
  useEffect(() => {
    if (!dbLayers.length) return;

    const map = new Map({
      target: mapRef.current,
      layers: [new TileLayer({source: new OSM(),}),],
      view: new View({
        center: fromLonLat([127.0016985, 37.5642135]),
        zoom: 11.8,
      }),
    });
    mapInstance.current = map;

    //wms 레이어 추가
    const wmsLayerObjects = {};
    dbLayers.forEach((layer, index) => {
      const id = `layer${index + 1}`;
      const wmsLayer = createWMSLayer(layer.layerId, visibleLayers[id]);
      map.addLayer(wmsLayer);
      wmsLayerObjects[id] = wmsLayer;
    });
    // 나중에 토글하려고 참조 저장
    mapInstance.current.wmsLayers = wmsLayerObjects;


    //geoserver WFS 요청 - geojson으로 받아옴
    //방법1. fetch - 자바스크립트 기본 내장 함수, json 변환 필요
    // fetch('/geoserver/ust21/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=ust21:parking&outputFormat=application/json')
    //   .then(res => res.json())
    //   .then(data => {
    //     const format = new GeoJSON();
    //     const features = format.readFeatures(data, {
    //       featureProjection: 'EPSG:3857',
    //     });
    //
    //     features.forEach(feature => {
    //       feature.setStyle(new Style({
    //         image: new Icon({
    //           src: '/parking.png', scale: 0.03, anchor: [0.5, 1]
    //         })
    //       }));
    //     });

    //방법2. axios - http 요청을 보내기 위해 사용하는 자바스크립트 라이브러리, 외부 라이브러리로 설치 필요, 자동 json 변환
    //async - await 방식 : try -catch 사용, async 안에서 사용
    //동기 방식 - promise가 처리될 때까지 기다림
    const loadParkingData = async () => {
      try {
        const res = await axios.get('/geoserver/ust21/ows', {
          params: {
            service: 'WFS',
            version: '1.0.0',
            request: 'GetFeature',
            typeName: 'ust21:parking',
            outputFormat: 'application/json',
          },
        });

        const format = new GeoJSON();
        const features = format.readFeatures(res.data, {
          featureProjection: 'EPSG:3857',
        });

        features.forEach((feature) => {
          feature.setStyle(
            new Style({
              image: new Icon({
                src: '/parking.png',
                scale: 0.03,
                anchor: [0.5, 1],
              }),
            })
          );
        });

        const vectorSource = new VectorSource({features});
        const vectorLayer = new VectorLayer({
          source: vectorSource,
          zIndex: 999,
        });

        const gangnamId = dbLayers.find(l => l.beomlye === '강남구 주차장')?.id;
        const layerKey = `layer${gangnamId}`;
        const isVisible = visibleLayers[layerKey] ?? true;

        vectorLayer.setVisible(isVisible);
        map.addLayer(vectorLayer);

        setParkingLayer(vectorLayer);
        setParkingList(
          features.map((f) => ({
            name: f.get('name') || '주차장',
            coords: f.getGeometry().getCoordinates(),
            ...f.getProperties(),
          }))
        );
      } catch (error) {
        console.error('WFS 요청 오류:', error);
      }
    };

    loadParkingData();


    //클릭 이벤트
    map.on('singleclick', (e) => {
      const feature = map.forEachFeatureAtPixel(e.pixel, f => f);
      if (feature) {
        const coords = feature.getGeometry().getCoordinates();
        const props = feature.getProperties();
        const index = parkingList.findIndex(p => p.name === props.name);
        const selectedParking = parkingList[index];
        //스프레드 연산자 - 객체나 배열을 복사/확장
        setClickedFeature({...props, coords});
        setSelectedParkingId(selectedParking?.id);
        moveTo(coords);
      }
    });

    //마커위에 마우스 올리면 커서 모양 바뀜
    map.on('pointermove', (e) => {
      if (e.dragging) return;
      const pixel = map.getEventPixel(e.originalEvent);
      const feature = map.forEachFeatureAtPixel(pixel, f => f);
      // setSelected(feature ? {...feature.getProperties(), coords: feature.getGeometry().getCoordinates()} : null);
      map.getTargetElement().style.cursor = feature ? 'pointer' : '';

      if (feature) {
        const coords = feature.getGeometry().getCoordinates();
        setHoveredFeature({...feature.getProperties(), coords});
      } else {
        setHoveredFeature(null);
      }
    });

    return () => map.setTarget(null);
  }, [dbLayers, visibleLayers]);

  const selected = hoveredFeature || clickedFeature;

  //팝업 표시
  useEffect(() => {
    if (selected && popupRef.current && mapInstance.current) {
      const overlay = new Overlay({
        element: popupRef.current, autoPan: false, offset: [0, -20]
      });

      mapInstance.current.addOverlay(overlay);
      overlay.setPosition(selected.coords);
    }
  }, [selected]);

  //레이어 따로
  const layers = dbLayers.map((layer, index) => ({
    id: `layer${index + 1}`,
    title: layer.beomlye,
    layerName: layer.layerId
  }));

  //jsx 렌더링
  return (
    <div className="map-container">
      {/*props - 컴포넌트 간 데이터 전달 : 부모에서 자식 컴포넌트로 값을 전달함
    주의해야할 점 : props는 읽기전용이기 때문에 자식에서 직접 바꾸면 안됨! */}
      <ParkingSidebar
        parkingList={parkingList}
        onSelect={handleSelect}
        selectedParkingId={selectedParkingId}
      />
      <div ref={mapRef} className="map"/>
      <ParkingPopup
        selected={selected}
        onClose={() => setClickedFeature(null)}
        popupRef={popupRef}/>
      <WMSLayerToggle
        layers={layers}
        visibleLayers={visibleLayers}
        onToggle={handleLayerToggle}
      />

    </div>);
};

export default MapView;

//console로 렌더링 최적화 확인, 렌더링이 덜 될수록 좋음
