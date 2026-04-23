"use client";

import { useEffect, useState } from "react";

export default function Navigation() {
  const [date, setDate] = useState("");

  useEffect(() => {
    const now = new Date();
    setDate(
      now.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })
    );
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        padding: "28px 40px",
        mixBlendMode: "multiply",
        pointerEvents: "none",
      }}
    >
      <span
        style={{
          fontFamily: "var(--mono)",
          fontSize: "11px",
          letterSpacing: "0.12em",
          color: "var(--black)",
          opacity: 0.5,
        }}
      >
        {date}
      </span>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: "4px",
          pointerEvents: "auto",
        }}
      >
        <a href="#about"    className="nav-link">About</a>
        <a href="#projects" className="nav-link">Projects</a>
        <a href="#contact"  className="nav-link">Contact</a>
      </div>
    </nav>
  );
}
