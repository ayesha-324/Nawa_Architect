import React from "react";
import { LayoutGrid, List, Maximize2 } from "lucide-react";
import { projects } from "../data/projects";
import Photo from "./Photo";

export default function Projects({
  filter,
  setFilter,
  list,
  setList,
  shown,
  select,
}) {
  return (
    <section id="projects">
      <div className="row">
        <div>
          <div className="eyebrow">Portfolio</div>
          <h2>Selected Projects</h2>
        </div>
        <div className="toggle">
          {[LayoutGrid, List].map((Icon, i) => (
            <button
              key={i}
              aria-label={i ? "List view" : "Grid view"}
              aria-pressed={list === !!i}
              onClick={() => setList(!!i)}
            >
              <Icon size={20} />
            </button>
          ))}
        </div>
      </div>
      <div className="filters">
        {["All", "3D Exteriors", "2D Drawings"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
          >
            {f}
          </button>
        ))}
      </div>
      <div
        key={filter}
        className={
          (list ? "list" : "grid") +
          (filter === "2D Drawings"
            ? " drawings"
            : filter === "All"
              ? " combined"
              : "")
        }
      >
        {shown.map((i) => {
          const [name, category] = projects[i];
          return (
            <button className="project" key={name} onClick={() => select(i)}>
              <div className="frame">
                <Photo index={i} />
              </div>
              <div>
                <h3>{name}</h3>
                <small>{category}</small>
              </div>
              <Maximize2 size={18} />
            </button>
          );
        })}
      </div>
    </section>
  );
}
