import React from "react";
import { projects } from "../data/projects";

export default function Photo({ index }) {
  const [name, type, file] = projects[index];
  return (
    <img
      className="art"
      src={"/" + file}
      alt={name + " · " + type}
      loading="lazy"
    />
  );
}
