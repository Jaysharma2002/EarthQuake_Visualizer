import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import '../Styles/quake.css'

const WORLD_BOUNDS = [
  [-60, -220], // SW
  [85, 220],   // NE
];

const widthToZoom = [
  { width: 1181, zoom: 2.2 },
  { width: 1094, zoom: 2.1 },
  { width: 1022, zoom: 2.0 },
  { width: 670,  zoom: 1.4 },
  { width: 620,  zoom: 1.3 },
  { width: 580,  zoom: 1.2 },
  { width: 500,  zoom: 1 },
  { width: 540,  zoom: 1.1 },
  { width: 1260, zoom: 2.3 },
  { width: 1350, zoom: 2.4 },
];

const defaultZoom = 2.5;

const magLevelClass = (mag) => {
  if (mag >= 5) return "high";
  if (mag >= 3) return "moderate";
  return "low";
};


const EarthquakeMap = ({ filters, searchTerm }) => {
  const [quakes, setQuakes] = useState([]);
  const [filteredQuakes, setFilteredQuakes] = useState([]);
  const [minZoom, setMinZoom] = useState(getZoomByWidth(window.innerWidth));

  useEffect(() => {
    fetch("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson")
      .then((res) => res.json())
      .then((data) => {
        setQuakes(data.features || []);
        setFilteredQuakes(data.features || []);
      })
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setMinZoom(getZoomByWidth(window.innerWidth));
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    let updated = quakes.filter((eq) => {
      const mag = eq.properties.mag;
      if (mag < 4.0 && filters.low) return true;
      if (mag >= 4.0 && mag < 5.0 && filters.moderate) return true;
      if (mag >= 5.0 && filters.strong) return true;
      return false;
    });

    if (searchTerm.trim() !== "") {
      updated = updated.filter((eq) =>
        eq.properties.place.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredQuakes(updated);
  }, [filters, searchTerm, quakes]);

  function getZoomByWidth(width) {
    const match = widthToZoom.find((item) => width <= item.width);
    return match ? match.zoom : defaultZoom;
  }

  return (
    <MapContainer
      center={[20, 0]}
      zoom={minZoom - 0.5}
      minZoom={minZoom}
      maxBounds={WORLD_BOUNDS}
      worldCopyJump={false}
      className="leaflet-container"
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
        bounds={WORLD_BOUNDS}
      />

      {filteredQuakes.map((quake) => {
        const [lon, lat, depth] = quake.geometry.coordinates;
        const { mag = 0, place, time, url } = quake.properties;

        return (
          <CircleMarker
            key={quake.id}
            center={[lat, lon]}
            radius={Math.max(2, mag * 2)}
            pathOptions={{
              fillColor: mag >= 5 ? "red" : mag >= 3 ? "orange" : "yellow",
              color: "#000",
              weight: 1,
              opacity: 1,
              fillOpacity: 0.7,
            }}
          >
            <Popup>
              <div className="quake-popup">
                <div className="qp-header">
                  <div className={`qp-badge ${magLevelClass(mag)}`}>
                    <span className="qp-mag">{mag?.toFixed(1)}</span>
                  </div>
                  <div className="qp-title">{quake.properties.title}</div>
                </div>

                <div className="qp-body">
                  <div className="qp-row">
                    <span className="qp-label">Location</span>
                    <span className="qp-value">{place}</span>
                  </div>
                  <div className="qp-row">
                    <span className="qp-label">Depth</span>
                    <span className="qp-value">{depth} km</span>
                  </div>
                </div>

                <div className="qp-footer">
                  <a className="qp-link" href={url} target="_blank" rel="noreferrer">
                    More info
                  </a>
                  <span className="qp-time">{new Date(time).toLocaleString()}</span>
                </div>
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
};

export default EarthquakeMap;
