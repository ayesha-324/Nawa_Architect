import { useEffect } from "react";

export default function useScrollAnimations(filter, list) {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const targets = document.querySelectorAll(
      "#projects > .row, .project, .split > *, .process li, footer > *",
    );
    const hero = document.getElementById("home");
    let observer, frame;
    function update() {
      frame = 0;
      const offset = Math.min(hero.offsetHeight, Math.max(0, window.scrollY));
      hero.style.setProperty("--drift", offset * 0.19 + "px");
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function stop() {
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      frame = 0;
      hero.style.removeProperty("--drift");
      targets.forEach((el) => el.classList.remove("waiting"));
    }
    function start() {
      stop();
      if (motion.matches || !("IntersectionObserver" in window)) return;
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.remove("waiting");
              observer.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -3% 0px" },
      );
      targets.forEach((el) => {
        if (el.getBoundingClientRect().top > window.innerHeight) {
          el.classList.add("waiting");
          observer.observe(el);
        }
      });
      window.addEventListener("scroll", onScroll, { passive: true });
      update();
    }
    start();
    motion.addEventListener("change", start);
    return () => {
      stop();
      motion.removeEventListener("change", start);
    };
  }, [filter, list]);
}
