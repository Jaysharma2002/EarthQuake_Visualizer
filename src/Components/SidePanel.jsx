import React from "react";
import "../Styles/SidePanel.css";

function SidePanel({ setShowSidePanel, filters, setFilters}) {
  const handleChange = (e) => {
    const { name, checked } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };
  return (
    <>
      {/* Overlay (click to close) */}
      <div className="overlay"></div>

      {/* Side Panel */}
      <div className="side-panel">
        <div className="panel-header">
          <h2>Filter Earthquakes</h2>
          <button className="close-btn" onClick={()=>setShowSidePanel(false)}>✕</button>
        </div>

        <div className="panel-content">
          <h4>Magnitude</h4>
          <label>
            <input type="checkbox" name='low' checked={filters.low} onChange={handleChange}/> Below 3.0
          </label>
          <label>
            <input type="checkbox" name='moderate' checked={filters.moderate} onChange={handleChange} /> 3.0 - 5.0
          </label>
          <label>
            <input type="checkbox" name='strong' checked={filters.strong} onChange={handleChange} /> Above 5.0
          </label>

        </div>
      </div>
    </>
  );
}

export default SidePanel;
