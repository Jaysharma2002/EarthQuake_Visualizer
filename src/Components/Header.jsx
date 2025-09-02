import React from "react";
import '../Styles/Header.css'
function Header({ setShowSidePanel,showSidePanel }) {
  return (
    <div className="header">
        <div className="headerstart">
            <div className="logo">🌍 Earthquake Visualizer</div>
            <input type="text" placeholder="Search by Place"></input>
        </div>
        <div className="headerend">
            <nav className="nav">
                <button className="filter-btn" onClick={()=>setShowSidePanel(!showSidePanel)}><i className="fa-solid fa-filter"></i>  Filters</button>
            </nav>
        </div>
    </div>
  );
}

export default Header;
