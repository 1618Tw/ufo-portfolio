import { getAllWorks } from "@/lib/works";
import PortalProjects from "@/components/PortalProjects";

export default function HomePage() {
  const works = getAllWorks().slice(0, 4);

  return (
    <main>
      {/* ── HERO ── */}
      <section
        id="hero"
        style={{
          position: "relative",
          width: "100vw",
          height: "100vh",
          background: "var(--white)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          overflow: "hidden",
        }}
      >
        <h1 className="hero-name">
          U<span>F</span>O
        </h1>
        <p className="hero-statement">I invent things.&nbsp;&nbsp;Some of them exist.</p>
        <div className="hero-rule" />
        <div className="scroll-hint">Scroll</div>
      </section>

      {/* ── PROJECTS ── */}
      <PortalProjects works={works} />
    </main>
  );
}
