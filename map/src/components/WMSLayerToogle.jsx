import React from 'react';
import '../style/WMSLayerToogle.css';

//3개의 props를 받음
const WMSLayerToggle = ({ layers, visibleLayers, onToggle }) => {
  return (
  <div className="wms-toggle-container">
    <strong className="wms-toggle-title">📌레이어 목록</strong>
    <hr className="wms-toggle-divider" />
    {layers.map((layer) => (
      <label key={layer.id} className="wms-toggle-label">
        <input
          type="checkbox"
          checked={visibleLayers[layer.id]}
          onChange={(e) => onToggle(layer.id, e.target.checked)}
          className="wms-toggle-checkbox"
        />
        {layer.title}
      </label>
    ))}
  </div>
  );
};

export default WMSLayerToggle;
