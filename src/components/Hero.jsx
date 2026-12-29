import React from "react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { slides } from "../data/projects";
import Navbar from "./Navbar";

export default function Hero({
  slide,
  setSlide,
  menu,
  setMenu,
  setFilter,
  select,
}) {
  function change(d) {
    setSlide((i) => (i + d + slides.length) % slides.length);
  }
  return (
    <section
      id="home"
      onKeyDown={(e) => {
        if (e.key === "Escape") setMenu(false);
      }}
    >
      <img className="back" src="/drawing6.webp" alt="" />
      <Navbar menu={menu} setMenu={setMenu} />
      <div className="heroPair">
        <div className="intro">
          <div className="eyebrow">Architecture & Interiors · Karachi</div>
          <h1>
            Spaces shaped
            <br />
            around you<span>.</span>
          </h1>
          <p>
            Residential and commercial architecture, from the first floor plan
            to the final interior.
          </p>
          <a className="gold" href="#projects">
            Explore Projects
          </a>
        </div>
        <button
          className="featured"
          aria-label={"Open " + slides[slide].name}
          onClick={() => {
            setFilter("All");
            select(slides[slide].index);
          }}
        >
          <img
            key={slide}
            src={"/" + slides[slide].src}
            alt={slides[slide].name}
            fetchPriority="high"
          />
          <span aria-live="polite">
            {slides[slide].name}
            <Maximize2 size={18} />
          </span>
        </button>
      </div>
      <div className="controls">
        <button onClick={() => change(-1)} aria-label="Previous slide">
          <ChevronLeft />
        </button>
        <button aria-label="Next slide" onClick={() => change(1)}>
          <ChevronRight />
        </button>
        <b>0{slide + 1}</b>
        <div className="track">
          <div style={{ width: ((slide + 1) * 100) / slides.length + "%" }} />
        </div>
        <span className="count">0{slides.length}</span>
        <div className="film">
          {slides.map(({ src, name }, i) => (
            <button
              key={src}
              aria-label={"Show " + name}
              aria-pressed={i === slide}
              onClick={() => setSlide(i)}
            >
              <img src={"/" + src} alt="" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
