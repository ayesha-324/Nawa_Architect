import React, { useState } from "react";
import useScrollAnimations from "./hooks/useScrollAnimations";
import { projects } from "./data/projects";
import Contact from "./components/Contact";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Process from "./components/Process";
import About from "./components/About";
import Footer from "./components/Footer";
import ProjectDialog from "./components/ProjectDialog";

export default function App() {
  const [choice, setChoice] = useState("");
  const [draft, setDraft] = useState("");

  const [slide, setSlide] = useState(0),
    [menu, setMenu] = useState(false),
    [list, setList] = useState(false),
    [selected, select] = useState(null),
    [service, setService] = useState(0);
  const [filter, setFilter] = useState("All");
  const shown = projects
    .map((_, i) => i)
    .filter((i) => filter === "All" || projects[i][1] === filter);
  useScrollAnimations(filter, list);

  return (
    <>
      <Hero
        slide={slide}
        setSlide={setSlide}
        menu={menu}
        setMenu={setMenu}
        setFilter={setFilter}
        select={select}
      />
      <main>
        <Projects
          filter={filter}
          setFilter={setFilter}
          list={list}
          setList={setList}
          shown={shown}
          select={select}
        />
        <Services
          service={service}
          setService={setService}
          setChoice={setChoice}
          setDraft={setDraft}
        />
        <Process />
        <About />
        <Contact
          choice={choice}
          setChoice={setChoice}
          draft={draft}
          setDraft={setDraft}
        />
      </main>
      <Footer />
      <ProjectDialog selected={selected} select={select} shown={shown} />
    </>
  );
}
