import React from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { nav } from "../data/site";
import Brand from "./Brand";

export default function Navbar({ menu, setMenu }) {
  return (
    <header className={menu ? "open" : ""}>
      <Brand />
      <nav>
        {nav.map((n) => (
          <a
            href={"#" + n.toLowerCase()}
            key={n}
            onClick={() => setMenu(false)}
          >
            {n}
          </a>
        ))}
      </nav>
      <a className="outline" href="#contact" onClick={() => setMenu(false)}>
        <MessageCircle size={18} />
        Start a Project
      </a>
      <button
        className="mobile"
        aria-label="Toggle menu"
        aria-expanded={menu}
        onClick={() => setMenu(!menu)}
      >
        {menu ? <X /> : <Menu />}
      </button>
    </header>
  );
}
