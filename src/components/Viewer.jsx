import React, { useRef, useState } from "react";
import { Plus, Minus } from "lucide-react";
import Photo from "./Photo";

export default function Viewer({ index }) {
  const [zoom, setZoom] = useState(1);
  const box = useRef(null),
    drag = useRef(null);
  function adjust(delta) {
    const el = box.current;
    const next = delta === 0 ? 1 : Math.max(1, Math.min(4, zoom + delta));
    const ratio = next / zoom;
    const x = (el.scrollLeft + el.clientWidth / 2) * ratio - el.clientWidth / 2;
    const y =
      (el.scrollTop + el.clientHeight / 2) * ratio - el.clientHeight / 2;
    setZoom(next);
    requestAnimationFrame(() => el.scrollTo(x, y));
  }
  return (
    <>
      <div
        className="stage"
        ref={box}
        style={{ cursor: zoom === 1 ? "zoom-in" : "grab" }}
        onPointerDown={(e) => {
          if (e.pointerType === "mouse" && zoom > 1) {
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = [
              e.clientX,
              e.clientY,
              box.current.scrollLeft,
              box.current.scrollTop,
            ];
          }
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          const [x, y, l, t] = drag.current;
          box.current.scrollTo(l + x - e.clientX, t + y - e.clientY);
        }}
        onLostPointerCapture={() => (drag.current = null)}
        onClick={() => {
          if (zoom === 1) adjust(1);
        }}
      >
        <div style={{ width: zoom * 100 + "%", height: zoom * 100 + "%" }}>
          <Photo index={index} />
        </div>
      </div>
      <div className="zoom">
        <button
          disabled={zoom === 1}
          aria-label="Zoom out"
          onClick={() => adjust(-0.5)}
        >
          <Minus />
        </button>
        <button aria-label="Reset zoom" onClick={() => adjust(0)}>
          {zoom * 100}%
        </button>
        <button
          disabled={zoom === 4}
          aria-label="Zoom in"
          onClick={() => adjust(0.5)}
        >
          <Plus />
        </button>
      </div>
    </>
  );
}
