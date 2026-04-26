import { getAllWorks } from "@/lib/works";
import PortalProjects from "@/components/PortalProjects";

export default function HomePage() {
  const works = getAllWorks().slice(0, 4);

  return (
    <main style={{ position: "relative", zIndex: 1 }}>
      {/* ── HERO ── */}
      <section
        id="hero"
        style={{
          position: "relative",
          width: "100vw",
          height: "100vh",
          background: "transparent",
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

      {/* ── ABOUT ── */}
      <section
        id="about"
        style={{
          minHeight: "100vh",
          background: "var(--black)",
          color: "var(--white)",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          alignItems: "center",
          padding: "120px 40px",
          gap: "80px",
        }}
      >
        <div>
          <p
            style={{
              fontFamily: "var(--mono)",
              fontSize: "10px",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "var(--red)",
              marginBottom: "32px",
            }}
          >
            About
          </p>
          <h2
            style={{
              fontFamily: "var(--display)",
              fontWeight: 900,
              fontSize: "clamp(56px, 7vw, 110px)",
              lineHeight: 0.9,
              textTransform: "uppercase",
            }}
          >
            Mind
            <br />
            on
            <br />
            <span style={{ color: "var(--yellow)" }}>fire.</span>
          </h2>
        </div>

        <div>
          <div
            style={{
              borderLeft: "2px solid var(--red)",
              paddingLeft: "24px",
              fontFamily: "var(--mono)",
              fontSize: "13px",
              lineHeight: 2,
              letterSpacing: "0.04em",
              opacity: 0.7,
            }}
          >
            <p>
              I&apos;m an inventor. Not a job title — a way of being. I work
              across communication, product design, software, and live
              experiences.
            </p>
            <p style={{ marginTop: "20px" }}>
              Every project starts with a question no one else is asking. Then
              I build until the answer exists.
            </p>
          </div>

          <div style={{ marginTop: "48px", display: "flex", flexDirection: "column" }}>
            {[
              { year: "2024 —", role: "Founder",           desc: "AI startup — local intelligence, your hands" },
              { year: "2022 —", role: "Creative Director", desc: "Independent — campaigns, identities, systems" },
              { year: "2019 —", role: "Event Producer",    desc: "Full-scale event design and execution" },
              { year: "2016 —", role: "Product Designer",  desc: "Objects, interfaces, systems" },
            ].map(({ year, role, desc }) => (
              <div
                key={year}
                style={{
                  display: "grid",
                  gridTemplateColumns: "90px 1fr",
                  gap: "16px",
                  padding: "16px 0",
                  borderTop: "1px solid rgba(255,255,255,0.1)",
                  fontFamily: "var(--mono)",
                  fontSize: "11px",
                }}
              >
                <span style={{ opacity: 0.4, letterSpacing: "0.1em" }}>{year}</span>
                <div style={{ opacity: 0.8 }}>
                  <strong
                    style={{
                      display: "block",
                      fontSize: "12px",
                      color: "var(--white)",
                      marginBottom: "2px",
                    }}
                  >
                    {role}
                  </strong>
                  {desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section
        id="contact"
        style={{
          minHeight: "60vh",
          background: "var(--white)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "120px 40px",
          borderTop: "3px solid var(--black)",
        }}
      >
        <p
          style={{
            fontFamily: "var(--mono)",
            fontSize: "10px",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            opacity: 0.4,
            marginBottom: "24px",
          }}
        >
          Let&apos;s talk
        </p>
        <h2
          style={{
            fontFamily: "var(--display)",
            fontWeight: 900,
            fontSize: "clamp(60px, 10vw, 160px)",
            lineHeight: 0.85,
            textTransform: "uppercase",
            color: "var(--black)",
          }}
        >
          Got an
          <br />
          idea?
          <br />
          <a
            href="mailto:paolo@withexxa.com"
            style={{
              textDecoration: "none",
              color: "inherit",
              borderBottom: "4px solid var(--red)",
              transition: "color 0.2s",
            }}
          >
            Write.
          </a>
        </h2>
        <div
          style={{
            marginTop: "80px",
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "var(--mono)",
            fontSize: "10px",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            opacity: 0.35,
            borderTop: "1px solid rgba(0,0,0,0.15)",
            paddingTop: "24px",
          }}
        >
          <span>© 2026 UFO</span>
          <span>Milan, IT</span>
          <span>Built local, runs everywhere</span>
        </div>
      </section>
    </main>
  );
}
