import React from "react";
import LocationMap from "./LocationMap";
import StudioDescription from "./StudioDescription";

export default function StudioLocation() {
  return (
    <div className="visit">
      <div className="studioProfile" id="studio-description">
        <h3>Architectural Designer</h3>
        <StudioDescription />
      </div>
      <LocationMap />
    </div>
  );
}
