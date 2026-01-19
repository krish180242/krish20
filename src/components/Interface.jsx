import React from "react";
import { solarSystemData } from "../data";

export default function Interface({ activePlanet, setActivePlanet }) {
  const planetData = solarSystemData.find((p) => p.name === activePlanet);

  return (
    <div className="interface">
      <h1 className="title">SOLAR SYSTEM</h1>

      {activePlanet && planetData && (
        <div className="info-panel">
          <button className="close-btn" onClick={() => setActivePlanet(null)}>
            ×
          </button>
          <h2>{planetData.name}</h2>
          <p className="details">{planetData.details}</p>
          <div className="stats">
            <div className="stat-item">
              <span className="label">Orbit Radius</span>
              <span className="value">{planetData.radius} AU (Scaled)</span>
            </div>
            <div className="stat-item">
              <span className="label">Orbital Speed</span>
              <span className="value">{planetData.speed}</span>
            </div>
             <div className="stat-item">
              <span className="label">Rotation</span>
              <span className="value">{planetData.rotationSpeed}</span>
            </div>
          </div>
        </div>
      )}

      {!activePlanet && (
        <div className="instructions">
          <p>Drag to Explore • Scroll to Zoom • Click a Planet for Details</p>
        </div>
      )}
    </div>
  );
}
