import React, {useEffect, useRef, useState} from 'react';
import '../style/Sidebar.css';

//3개의 props를 받음
const ParkingSidebar = ({parkingList, onSelect, selectedParkingId}) => {
  //검색 입력 상태 저장 - 기본값은 빈 문자열
  const [searchInput, setSearchInput] = useState('');

  //선택된 항목에 대한 ref 배열 생성
  const itemRefs = useRef({});

  // 선택된 항목이 바뀌면 해당 요소로 스크롤 이동
  useEffect(() => {
    if (
      selectedParkingId !== null &&
      itemRefs.current[selectedParkingId]
    ) {
      itemRefs.current[selectedParkingId].scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [selectedParkingId]);

  //주차장 객체 배열에서 조건을 만족하는 것만 골라서 새 배열로 만듦
  //대소문자 구분없이 자동필터
  const filteredList = parkingList.filter((parking) =>
    (parking.name || '주차장').toLowerCase().includes(searchInput.toLowerCase())
  );

  return (
    <div className="sidebar">
      <h3 className="sidebar-title">
        🚗강남구 주차장 목록
      </h3>

      {/*검색창
    이벤트 핸들링 - onClick, onChange, onKeyDown, onMouseOver&out : 사용자의 입력, 클릭, 마우스 동작 등에 반응
    */}
      <div className="sidebar-search">

        {/*입력한 텍스트를 searchInput으로 업데이트*/}
        <input
          type="text"
          placeholder="주차장 이름"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="sidebar-input"
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              //기본동작 방지
              e.preventDefault();
            }
          }}
        />

        <button
          disabled
          className="sidebar-button"
        >
          검색
        </button>
      </div>


      {/*filterList에 따라 리스트가 동적으로 렌더링
    map() - 배열 반복 렌더링 : 배열을 화면에 반복적으로 출력할 때 사용*/}
      <ul className="sidebar-list">
        {filteredList.map((parking, index) => (
          <li
            key={index}
            ref={(el) => (itemRefs.current[parking.id] = el)}
            onClick={() => onSelect(parking, index)}
            className={`sidebar-item ${selectedParkingId === index ? 'selected' : ''}`}
          >

          <span className="sidebar-index">
            {index + 1}
          </span>

            <span>{parking.name || '주차장'}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ParkingSidebar;