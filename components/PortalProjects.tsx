"use client";

import { useEffect, useRef } from "react";
import type { Work } from "@/lib/types";

const THEME_BG: Record<string, string> = {
  red:    "#E8001D",
  blue:   "#0033CC",
  yellow: "#FFD100",
  black:  "#0A0A0A",
};
const THEME_FG: Record<string, string> = {
  red:    "#FFFFFF",
  blue:   "#FFFFFF",
  yellow: "#0A0A0A",
  black:  "#FFFFFF",
};

function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function PortalProjects({ works }: { works: Work[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function update() {
      const container = containerRef.current;
      if (!container) return;
      const wh = window.innerHeight;
      container
        .querySelectorAll<HTMLDivElement>(".project-wrapper")
        .forEach((wrapper) => {
          const inner = wrapper.querySelector<HTMLDivElement>(".project-inner");
          if (!inner) return;
          const { top } = wrapper.getBoundingClientRect();
          const progress = 1 - Math.min(Math.max(top / wh, 0), 1);
          const t =
            progress < 0.5
              ? 2 * progress * progress
              : 1 - Math.pow(-2 * progress + 2, 2) / 2;
          const r = t < 0.05 ? 0 : 6 * (1 - t);
          inner.style.clipPath = `inset(${100 * (1 - t)}% ${42 * (1 - t)}% 0% ${42 * (1 - t)}% round ${r}px)`;
          inner.style.transform = `scale(${0.92 + 0.08 * t})`;
        });
    }

    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div ref={containerRef} id="projects">
      {works.map((work, i) => {
        const bg = THEME_BG[work.theme] ?? "#E8001D";
        const fg = THEME_FG[work.theme] ?? "#FFFFFF";

        return (
          <div
            key={work.slug}
            className="project-wrapper"
            style={{ position: "relative", height: "250vh", width: "100vw" }}
          >
            <div
              style={{
                position: "sticky",
                top: 0,
                width: "100vw",
                height: "100vh",
                overflow: "hidden",
              }}
            >
              <div
                className="project-inner"
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  padding: "80px 40px 48px",
                  clipPath: "inset(100% 50% 0% 50%)",
                  willChange: "clip-path, transform",
                  background: hexToRgba(bg, 0.65),
                  color: fg,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: "11px",
                      letterSpacing: "0.15em",
                      opacity: 0.6,
                    }}
                  >
                    {String(i + 1).padStart(2, "0")} —
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: "10px",
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      border: `1px solid ${fg}`,
                      padding: "4px 10px",
                      opacity: 0.7,
                    }}
                  >
                    {work.category.toUpperCase()}
                  </span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                  <h2
                    style={{
                      fontFamily: "var(--display)",
                      fontWeight: 900,
                      fontSize: "clamp(72px, 12vw, 180px)",
                      lineHeight: 0.88,
                      letterSpacing: "-0.02em",
                      textTransform: "uppercase",
                    }}
                  >
                    {work.title}
                  </h2>
                  <p
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: "12px",
                      lineHeight: 1.8,
                      letterSpacing: "0.05em",
                      maxWidth: "520px",
                      opacity: 0.8,
                    }}
                  >
                    {work.description}
                  </p>
                  <a
                    href={`/works/${work.slug}`}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "10px",
                      fontFamily: "var(--mono)",
                      fontSize: "11px",
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      textDecoration: "none",
                      color: fg,
                      opacity: 0.7,
                      transition: "opacity 0.2s",
                    }}
                  >
                    View project →
                  </a>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
