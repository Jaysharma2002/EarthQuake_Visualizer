import React,{useState} from 'react'
import './App.css'
import SidePanel from './Components/SidePanel'
import EarthquakeMap from './Components/EarthquakeMap'
import Header from './Components/Header'
function App() {

  const [showSidePanel,setShowSidePanel]=useState(false)
  const [filters,setFilters]=useState({
    low: true,
    moderate: true,
    strong: true,
  })
  return (
    <>
      <div className='headercontainer'> 
        <Header setShowSidePanel={setShowSidePanel} showSidePanel={showSidePanel}/>
      </div>
      <div className='Content-Container'>
        <div className="map-container">
          <EarthquakeMap filters={filters }/>
        </div>
        {showSidePanel?
          <div className='sidepanel-container'>
            <SidePanel setShowSidePanel={setShowSidePanel} filters={filters} setFilters={setFilters}/>
          </div>:[]}
      </div>  
    </>
  )
}

export default App
