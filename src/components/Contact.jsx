import React, { useEffect, useRef } from "react";
import { ChevronDown, MessageCircle, Mail, Phone } from "lucide-react";
import { services } from "../data/services";
import { whatsapp } from "../data/site";
import BusinessHours from "./BusinessHours";
import StudioLocation from "./StudioLocation";

export default function Contact({ choice, setChoice, draft, setDraft }) {
  const preview = useRef(null);
  useEffect(() => {
    if (draft) preview.current?.focus({ preventScroll: true });
  }, [draft]);
  function prepare(e) {
    e.preventDefault();
    const f = e.currentTarget;
    const fields = new FormData(f);
    const value = (k) => fields.get(k).trim();
    for (const k of ["name", "phone", "details"]) {
      const input = f.elements.namedItem(k);
      const invalid =
        k === "phone"
          ? !/^\+?[0-9 ().-]+$/.test(value(k)) ||
            !/^\d{7,15}$/.test(value(k).replace(/\D/g, ""))
          : !value(k);
      if (invalid) {
        input.setCustomValidity(
          k === "phone"
            ? "Enter a phone number with 7 to 15 digits."
            : "Please fill in this field.",
        );
        input.reportValidity();
        return;
      }
    }
    setDraft(
      [
        "Hello NAWA, I would like to discuss a project.",
        "",
        "Name: " + value("name"),
        "Phone: " + value("phone"),
        value("email") && "Email: " + value("email"),
        "Service: " + choice,
        value("size") && "Plot size: " + value("size"),
        "",
        "Project details:",
        value("details"),
      ]
        .filter((x) => x !== false && x !== "")
        .join("\n"),
    );
  }
  return (
    <section id="contact">
      <div className="inquiryIntro">
        <div className="eyebrow">Contact the studio</div>
        <h2>
          Let’s discuss
          <br />
          your project.
        </h2>
        <p>
          Tell us what you want to build and how you plan to use the space. If
          you know your plot dimensions, include them below.
        </p>
        <a href="tel:03158319151 ">
          <Phone size={18} />
          03158319151 
        </a>
         <a href="tel:03332436152">
          <Phone size={18} />
          03332436152(Jazz)
        </a>
        <a href="mailto:nawa.city@gmail.com">
          <Mail size={18} />
          nawa.city@gmail.com
        </a>
        <BusinessHours />
      </div>
      <form
        className="enquiry"
        aria-label="Project inquiry"
        onSubmit={prepare}
        onInput={(e) => e.target.setCustomValidity("")}
      >
        <div className="fields" hidden={!!draft}>
          <h3 className="wide formTitle">Project inquiry</h3>
          <label>
            Full name
            <input
              required
              name="name"
              autoComplete="name"
              maxLength={70}
              placeholder="Your name"
            />
          </label>
          <label>
            Phone number
            <input
              required
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={24}
              placeholder="+92 3XX XXXXXXX"
            />
          </label>
          <label>
            Email <span className="optional">(optional)</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              maxLength={100}
              placeholder="you@example.com"
            />
          </label>
          <label>
            Plot size <span className="optional">(optional)</span>
            <input name="size" placeholder="e.g. 120 sq yd" maxLength={50} />
          </label>
          <label className="wide">
            Service
            <span className="pick">
              <select
                required
                value={choice}
                onChange={(e) => setChoice(e.target.value)}
                name="service"
              >
                <option value="" disabled>
                  Choose a service
                </option>
                {services.map(([name]) => (
                  <option key={name}>{name}</option>
                ))}
                <option>General inquiry</option>
              </select>
              <ChevronDown size={17} />
            </span>
          </label>
          <label className="wide">
            Project details
            <textarea
              name="details"
              rows={3}
              required
              maxLength={500}
              placeholder="What would you like to design or build?"
            />
          </label>
          <div className="wide actions">
            <button className="gold" type="submit">
              Review inquiry
            </button>
            <small>Review first, then send via WhatsApp or email.</small>
          </div>
        </div>
        {draft && (
          <div className="review">
            <h3 tabIndex={-1} ref={preview}>
              Review your inquiry
            </h3>
            <p>{draft}</p>
            <small>
              Choose an app below, then press Send in that app to share your
              inquiry with NAWA.
            </small>
            <div className="actions">
              <a
                className="gold"
                href={whatsapp(draft)}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={17} />
                Open WhatsApp
              </a>
              <a
                href={
                  "mailto:nawa.city@gmail.com?subject=" +
                  encodeURIComponent("NAWA inquiry — " + choice) +
                  "&body=" +
                  encodeURIComponent(draft)
                }
              >
                <Mail size={18} />
                Open email
              </a>
            </div>
            <button
              type="button"
              onClick={() => {
                setDraft("");
                requestAnimationFrame(() =>
                  document.querySelector("#contact input").focus(),
                );
              }}
            >
              Edit details
            </button>
          </div>
        )}
      </form>
      <StudioLocation />
    </section>
  );
}
