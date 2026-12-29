import React from "react";
import StudioDescription from "./StudioDescription";

export default function About() {
  return (
    <section id="about" className="split">
      <div>
        <div className="eyebrow">About the studio</div>
        <h2>NAWA Architect</h2>
        <StudioDescription />
        <a className="gold" href="#contact">
          Contact the Studio
        </a>
      </div>
      <img src="/table.jpg" alt="Plans and material samples on a studio desk" />
    </section>
  );
}
