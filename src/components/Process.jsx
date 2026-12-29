import React from "react";
import { stages } from "../data/stages";

export default function Process() {
  return (
    <section className="process">
      <div className="eyebrow">Our process</div>
      <h2>From survey to site</h2>
      <ol>
        {stages.map(([Icon, title, copy]) => (
          <li key={title}>
            <Icon size={33} />
            <h3>{title}</h3>
            <p>{copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
