import React from "react";
import TikTok from "./TikTok";
import {
  MapPin,
  Instagram,
  Facebook,
  Youtube,
  MessageCircle,
  Mail,
  Phone,
} from "lucide-react";
import { nav, mapsLink, whatsapp } from "../data/site";
import Brand from "./Brand";

export default function Footer() {
  return (
    <footer>
      <div className="contacts">
        <div>
          <Brand />
        </div>
        <div className="quick">
          <strong>Explore</strong>
          {nav.slice(0, 4).map((n) => (
            <a key={n} href={"#" + n.toLowerCase()}>
              {n}
            </a>
          ))}
        </div>
        <div>
          <strong>Get in touch</strong>
          <a href="mailto:nawa.city@gmail.com">
            <Mail />
            nawa.city@gmail.com
          </a>
          <a href="tel:03158319151">
            <Phone />
            03158319151
          </a>
           <a href="tel:03332436152">
            <Phone />
            03332436151(Jazz)
          </a>
        </div>
        <div>
          <strong>Studio</strong>
          <a target="_blank" rel="noreferrer" href={mapsLink}>
            <MapPin />
            Room 2, 1st Floor, Rainbow Hotel
            <br />
            Quaidabad, Landhi, Karachi
          </a>
        </div>
      </div>
      <div className="bottom">
        <small>© 2026 NAWA Architect</small>
        <div>
          {[
            [Facebook, "Facebook", "https://www.facebook.com/nawamuaaz"],
            [
              Instagram,
              "Instagram",
              "https://www.instagram.com/nawaarchitecture?lqvp=MWZ5dGF5Z3F1djdlaQ==",
            ],
            [Youtube, "YouTube", "https://www.youtube.com/nawacity6292"],
            [
              TikTok,
              "TikTok",
              "https://www.tiktok.com/@nawaarchitect?_r=1&_t=ZS-990Tu2Rkj3Y",
            ],
            [MessageCircle, "WhatsApp", whatsapp()],
          ].map(([Icon, n, url]) => (
            <a key={n} href={url} title={n} target="_blank" rel="noreferrer">
              <Icon />
              {n}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
