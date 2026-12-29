import React from "react";
import { Plus, Minus } from "lucide-react";
import { services } from "../data/services";

export default function Services({ service, setService, setChoice, setDraft }) {
  return (
    <section id="services" className="split">
      <img
        key={service}
        src={
          [
            "/drawing6.webp",
            "/drawing2.webp",
            "/n6.webp",
            "/table.jpg",
            "/drawing4.webp",
            "/drawing2.webp",
            "/table.jpg",
          ][service] || "/drawing6.webp"
        }
        alt={services[service]?.[0] || "Architectural sketch"}
      />
      <div>
        <div className="eyebrow">Expertise</div>
        <h2>Our Services</h2>
        {services.map(([name, desc], i) => (
          <div className="item" key={name}>
            <button
              aria-expanded={service === i}
              onClick={() => setService(service === i ? -1 : i)}
            >
              {name}
              {service === i ? <Minus /> : <Plus />}
            </button>
            {service === i && (
              <>
                <p>{desc}</p>
                <a
                  className="ask"
                  href="#contact"
                  onClick={() => {
                    setChoice(name);
                    setDraft("");
                  }}
                >
                  Request this service
                </a>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
