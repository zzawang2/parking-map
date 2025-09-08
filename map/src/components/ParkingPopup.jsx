import React from 'react';
import '../style/ParkingPopup.css';
import {transform} from 'ol/proj';


//3개의 props를 받음
const ParkingPopup = ({selected, onClose, popupRef}) => {
  return (
    <div
      ref={popupRef}
      className={`parking-popup ${selected ? '' : 'hidden'}`}
    >
      <button
        onClick={onClose}
        className="popup-close-btn"
        aria-label="닫기"
      >
        ×
      </button>

      {/*팝업 내용 - 조건부 렌더링*/}
      {selected && (
        <>
          <div className="popup-title">
            {selected.name || '주차장'}
          </div>
          <div className="popup-content">
            {(() => {
              const [lon, lat] = transform(selected.coords, 'EPSG:3857', 'EPSG:4326');
              return (
                <>
                  <p><strong>경도:</strong> {lon.toFixed(6)}</p>
                  <p><strong>위도:</strong> {lat.toFixed(6)}</p>
                </>
              );
            })()}
          </div>
        </>
      )}
    </div>
  );
};

export default ParkingPopup;
