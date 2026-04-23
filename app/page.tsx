export default function HomePage() {
  return (
    <main>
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
    </main>
  );
}
