package com.example.parkingapi;

import org.springframework.stereotype.Component;
import java.util.List;
import com.example.parkingapi.entity.Parking;

//마커 시각화 - 백엔드에서 데이터를 geojson 형식으로 제공해야 openlayers가 읽을 수 있음
//스프링부트는 기본적으로 List<> 객체를 json으로만 직렬화, geojson 형태는 안해주기에 직접 변환 로직을 작성
@Component
public class GeoJsonConverter {

  public String convertToGeoJson(List<Parking> parkings) {
    StringBuilder geoJson = new StringBuilder();
    geoJson.append("{ \"type\": \"FeatureCollection\", \"features\": [");

    for (int i = 0; i < parkings.size(); i++) {
      Parking p = parkings.get(i);
      geoJson.append("{")
        .append("\"type\": \"Feature\",")
        .append("\"geometry\": {")
        .append("\"type\": \"Point\",")
        .append("\"coordinates\": [")
        .append(p.getGeom().getX()).append(", ").append(p.getGeom().getY())
        .append("]},")
        .append("\"properties\": {")
        .append("\"id\": ").append(p.getId()).append(",")
        .append("\"name\": \"").append(p.getName()).append("\"")
        .append("}}");

      if (i < parkings.size() - 1) geoJson.append(",");
    }

    geoJson.append("]}");
    return geoJson.toString();
  }
}
