import React, { useState } from "react";
import { Plus, Minus, MapPin } from "lucide-react";
import { mapsLink } from "../data/site";

export default function LocationMap() {
  const [zoom, setZoom] = useState(1);
  return (
    <div className="studioMap" id="location">
      <div
        className="localMap"
        role="group"
        aria-label="NAWA Architect location in Quaidabad"
      >
        <a
          className="mapTarget"
          href={mapsLink}
          aria-label="Open NAWA Architect in Google Maps"
          rel="noreferrer"
        >
          <img
            className="streetPlan"
            style={{ transform: "scale(" + [1, 1.42, 2, 2.75][zoom] + ")" }}
            src="/Quaidabad.svg"
            alt="Quaidabad near National Highway N-5 and Landhi Road"
          />
          <span className="studioPin">
            <span>NAWA Architect</span>
            <MapPin size={38} fill="#a33f28" color="white" />
          </span>
        </a>
        <div className="zoomMap">
          <button
            type="button"
            aria-label="Zoom in on map"
            onClick={() => setZoom(zoom + 1)}
            disabled={zoom === 3}
          >
            <Plus size={18} />
          </button>
          <button
            type="button"
            aria-label="Zoom out on map"
            onClick={() => setZoom(zoom - 1)}
            disabled={zoom === 0}
          >
            <Minus size={18} />
          </button>
        </div>
        <a
          className="mapCredit"
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noreferrer"
        >
          © OpenStreetMap contributors
        </a>
      </div>
      <div className="mapLinks">
        <address>
          <a className="addressLink" href={mapsLink}>
            Room 2, 1st Floor, Rainbow Hotel
            <br />
            Quaidabad, Landhi, Karachi
          </a>
        </address>
        <a
          href={mapsLink}
          className="gold"
          target="_blank"
          rel="noopener noreferrer"
        >
          <MapPin size={17} />
          Get directions
        </a>
      </div>
      <a
        className="openGoogle"
        href={mapsLink}
        target="_blank"
        rel="noopener noreferrer"
      >
        Open in Google Maps
      </a>
    </div>
  );
}
