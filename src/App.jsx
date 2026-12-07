import { useEffect } from "react";
import markup from "./portfolioMarkup.html?raw";
import { portfolioScripts } from "./portfolioScripts.js";

export default function App() {
  useEffect(() => {
    if (!window.location.hash) return;

    const target = document.getElementById(
      decodeURIComponent(window.location.hash.slice(1)),
    );
    target?.scrollIntoView();
  }, []);

  useEffect(() => {
    if (document.getElementById("source-portfolio-scripts")) return;
    const script = document.createElement("script");
    script.id = "source-portfolio-scripts";
    script.textContent = portfolioScripts;
    document.body.appendChild(script);
  }, []);

  useEffect(() => {
    const counters = [...document.querySelectorAll("#portfolio .stat strong")];
    if (!counters.length) return undefined;

    const animations = [];
    const animate = (element, target, suffix, index) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        element.textContent = `${target}${suffix}`;
        return;
      }

      element.textContent = `0${suffix}`;
      let frame = 0;
      const timer = window.setTimeout(() => {
        const duration = 1800;
        let startedAt;
        const tick = (now) => {
          if (startedAt === undefined) startedAt = now;
          const progress = Math.min((now - startedAt) / duration, 1);
          const eased = 1 - (1 - progress) ** 3;
          const value = progress === 1 ? target : Math.floor(target * eased);
          element.textContent = `${value}${suffix}`;
          if (progress < 1) frame = window.requestAnimationFrame(tick);
        };
        frame = window.requestAnimationFrame(tick);
      }, index * 110);
      animations.push(() => {
        window.clearTimeout(timer);
        window.cancelAnimationFrame(frame);
      });
    };

    if (!("IntersectionObserver" in window)) {
      counters.forEach((element, index) => {
        const [, number, suffix] = element.textContent.trim().match(/^(\d+)(.*)$/);
        animate(element, Number(number), suffix, index);
      });
      return () => animations.forEach((cancel) => cancel());
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = counters.indexOf(entry.target);
          const [, number, suffix] = entry.target.textContent.trim().match(/^(\d+)(.*)$/);
          observer.unobserve(entry.target);
          animate(entry.target, Number(number), suffix, index);
        });
      },
      { threshold: 0.3 },
    );
    counters.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      animations.forEach((cancel) => cancel());
    };
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
