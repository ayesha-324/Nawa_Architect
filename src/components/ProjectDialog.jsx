import React, { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X, MessageCircle } from "lucide-react";
import { projects } from "../data/projects";
import { whatsapp } from "../data/site";
import Viewer from "./Viewer";

export default function ProjectDialog({ selected, select, shown }) {
  const dialog = useRef(null);
  function cycle(d) {
    select((i) => shown[(shown.indexOf(i) + d + shown.length) % shown.length]);
  }
  useEffect(() => {
    if (selected !== null && !dialog.current.open) dialog.current.showModal();
  }, [selected]);
  return (
    <dialog
      ref={dialog}
      aria-labelledby="title"
      onClose={() => select(null)}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") cycle(1);
        if (e.key === "ArrowLeft") cycle(-1);
      }}
    >
      {selected !== null && (
        <article>
          <h3 id="title">{projects[selected][0]}</h3>
          <div className="row">
            <button aria-label="Previous project" onClick={() => cycle(-1)}>
              <ChevronLeft />
            </button>
            <button aria-label="Next project" onClick={() => cycle(1)}>
              <ChevronRight />
            </button>
            <button aria-label="Close" onClick={() => dialog.current.close()}>
              <X />
            </button>
          </div>
          <Viewer key={selected} index={selected} />

          <a
            className="gold"
            href={whatsapp(
              "Hello NAWA, I like the " +
                projects[selected][0] +
                " design. Can we discuss a similar project?",
            )}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} />
            Discuss on WhatsApp
          </a>
        </article>
      )}
    </dialog>
  );
}
