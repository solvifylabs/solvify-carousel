"use client";
import { useState, useRef } from "react";
import html2canvas from "html2canvas";

const SLIDES = [
  {
    type: "hook",
    topLabel: "SOLVIFY LABS",
    bigNumber: "60%",
    mainText: "de las PyMEs\ntiene fugas\nde dinero",
    bottomText: "Y la mayoría no sabe de dónde vienen.",
    accent: true,
  },
  {
    type: "problem",
    topLabel: "FUGA #1",
    icon: "🔌",
    title: "Herramientas\ndesconectadas",
    description:
      "Tus sistemas no se hablan entre sí.\nCada área trabaja en su isla\ny la información se pierde en el camino.",
    visualType: "disconnected",
  },
  {
    type: "problem",
    topLabel: "FUGA #2",
    icon: "📋",
    title: "Datos\nduplicados",
    description:
      "El mismo dato cargado dos veces\nen dos sistemas distintos.\nTiempo perdido, errores garantizados.",
    visualType: "duplicated",
  },
  {
    type: "problem",
    topLabel: "FUGA #3",
    icon: "🎲",
    title: "Decisiones\npor intuición",
    description:
      "Sin métricas claras, decidís\ncon el estómago.\nCada error tiene un costo real.",
    visualType: "no_data",
  },
  {
    type: "solution",
    topLabel: "LA SOLUCIÓN",
    title: "Cerramos las fugas\ncon sistemas que\nrealmente funcionan.",
    points: [
      { icon: "◆", text: "Diagnóstico de procesos ineficientes" },
      { icon: "◆", text: "Integración de sistemas y herramientas" },
      { icon: "◆", text: "Dashboards con métricas clave" },
      { icon: "◆", text: "Decisiones basadas en datos reales" },
    ],
  },
  {
    type: "cta",
    topLabel: "SOLVIFY LABS",
    title: "¿Tu empresa\ntiene fugas\nde dinero?",
    subtitle: "Te hacemos una auditoría\nexpress gratis.",
    ctaText: "Agendá tu auditoría →",
    bottomNote: "Link en bio",
  },
];

const LOGO_SRC = "/solvify-removebg-preview.png";

const SolvifyLogo = ({ size = 40 }) => (
  <img src={LOGO_SRC} alt="Solvify Labs" width={size} height={size} style={{ objectFit: "contain" }} />
);

const StarDecor = ({ style }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    style={{ opacity: 0.3, ...style }}
  >
    <path
      d="M8 0 L9.5 6.5 L16 8 L9.5 9.5 L8 16 L6.5 9.5 L0 8 L6.5 6.5 Z"
      fill="white"
    />
  </svg>
);

const SpeedBar = ({ label, value, max, color, delay }) => (
  <div style={{ marginBottom: 12 }}>
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: 4,
        fontSize: 11,
        fontFamily: "'Space Mono', monospace",
        letterSpacing: "0.05em",
      }}
    >
      <span style={{ color: "#888" }}>{label}</span>
      <span style={{ color }}>{value}</span>
    </div>
    <div
      style={{
        width: "100%",
        height: 3,
        background: "#1a1a1a",
        borderRadius: 2,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${(parseFloat(value) / max) * 100}%`,
          height: "100%",
          background: color,
          borderRadius: 2,
          transition: "width 1s ease",
          transitionDelay: delay,
        }}
      />
    </div>
  </div>
);

export default function Carousel() {
  const [current, setCurrent] = useState(0);
  const [exporting, setExporting] = useState(false);
  const slideRef = useRef(null);

  const goTo = (idx) => {
    if (idx >= 0 && idx < SLIDES.length) setCurrent(idx);
  };

  const exportSlides = async () => {
    setExporting(true);
    const images = [];

    for (let i = 0; i < SLIDES.length; i++) {
      setCurrent(i);
      await new Promise((r) => setTimeout(r, 300));

      const canvas = await html2canvas(slideRef.current, {
        scale: 3,
        useCORS: true,
        backgroundColor: "#000",
        logging: false,
        onclone: (_doc, el) => {
          el.querySelectorAll("*").forEach((node) => {
            const s = node.style;
            if (s && s.backgroundImage && s.backgroundImage !== "none") {
              s.backgroundImage = "none";
            }
          });
        },
      });

      images.push({
        name: `slide-${String(i + 1).padStart(2, "0")}.png`,
        data: canvas.toDataURL("image/png"),
      });
    }

    await fetch("/api/save-slides", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ images }),
    });

    setCurrent(0);
    setExporting(false);
    alert(`✅ ${images.length} slides guardadas en public/slides/`);
  };

  const slide = SLIDES[current];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        padding: "20px 0",
        fontFamily: "'Outfit', sans-serif",
        background: "transparent",
        minHeight: "100vh",
        justifyContent: "center",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Space+Mono:wght@400;700&display=swap"
        rel="stylesheet"
      />

      {/* Slide Container - Instagram 4:5 (1080x1350) */}
      <div
        ref={slideRef}
        style={{
          width: 360,
          height: 360,
          background: "#000",
          borderRadius: 8,
          position: "relative",
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        {/* Subtle grid pattern */}
        <svg
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          width="100%"
          height="100%"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Corner accents */}
        <div
          style={{
            position: "absolute",
            top: 20,
            left: 20,
            width: 20,
            height: 20,
            borderTop: "1px solid rgba(255,255,255,0.15)",
            borderLeft: "1px solid rgba(255,255,255,0.15)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 20,
            right: 20,
            width: 20,
            height: 20,
            borderBottom: "1px solid rgba(255,255,255,0.15)",
            borderRight: "1px solid rgba(255,255,255,0.15)",
          }}
        />

        {/* Logo watermark */}
        <div
          style={{
            position: "absolute",
            top: 18,
            right: 18,
            zIndex: 10,
            opacity: 0.5,
          }}
        >
          <SolvifyLogo size={40} />
        </div>

        {/* SLIDE: Hook */}
        {slide.type === "hook" && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "22px 28px",
            }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.3em",
                color: "#555",
                fontFamily: "'Space Mono', monospace",
                marginBottom: 10,
              }}
            >
              {slide.topLabel}
            </div>
            <div
              style={{
                fontSize: 64,
                fontWeight: 900,
                color: "#fff",
                lineHeight: 0.9,
                marginBottom: 10,
              }}
            >
              {slide.bigNumber}
            </div>
            <div
              style={{
                fontSize: 18,
                fontWeight: 300,
                color: "#ccc",
                lineHeight: 1.5,
                whiteSpace: "pre-line",
                marginBottom: 14,
              }}
            >
              {slide.mainText}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div
                style={{
                  width: 24,
                  height: 1,
                  background: "linear-gradient(90deg, #fff, transparent)",
                }}
              />
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#fff",
                  letterSpacing: "0.05em",
                }}
              >
                {slide.bottomText}
              </span>
            </div>
            <div style={{ position: "absolute", bottom: 44, right: 50 }}>
              <StarDecor />
            </div>
            <div
              style={{
                position: "absolute",
                bottom: 18,
                right: 50,
                display: "flex",
                alignItems: "center",
                gap: 6,
                opacity: 0.4,
                fontSize: 9,
                color: "#fff",
                fontFamily: "'Space Mono', monospace",
                letterSpacing: "0.1em",
              }}
            >
              DESLIZÁ →
            </div>
          </div>
        )}

        {/* SLIDE: Problem */}
        {slide.type === "problem" && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "22px 28px",
            }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.3em",
                color: "#ff4444",
                fontFamily: "'Space Mono', monospace",
                marginBottom: 10,
              }}
            >
              {slide.topLabel}
            </div>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{slide.icon}</div>
            <div
              style={{
                fontSize: 24,
                fontWeight: 700,
                color: "#fff",
                marginBottom: 8,
                lineHeight: 1.2,
              }}
            >
              {slide.title}
            </div>
            <div
              style={{
                fontSize: 15,
                fontWeight: 300,
                color: "#999",
                lineHeight: 1.6,
                whiteSpace: "pre-line",
              }}
            >
              {slide.description}
            </div>

            {slide.visualType === "disconnected" && (
              <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 8 }}>
                {["CRM", "VENTAS", "ADMIN"].map((tool, i) => (
                  <div key={tool} style={{ display: "flex", alignItems: "center" }}>
                    <div
                      style={{
                        padding: "8px 10px",
                        border: "1px solid rgba(255,68,68,0.4)",
                        borderRadius: 6,
                        fontFamily: "'Space Mono', monospace",
                        fontSize: 9,
                        color: "#ff4444",
                        textAlign: "center",
                      }}
                    >
                      {tool}
                    </div>
                    {i < 2 && (
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", margin: "0 2px" }}>
                        <div style={{ width: 14, height: 1, background: "rgba(255,68,68,0.3)", borderTop: "1px dashed rgba(255,68,68,0.4)" }} />
                        <span style={{ fontSize: 8, color: "#ff4444", marginTop: 2 }}>✕</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {slide.visualType === "duplicated" && (
              <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 6 }}>
                {[1, 2].map((n) => (
                  <div
                    key={n}
                    style={{
                      padding: "9px 14px",
                      border: `1px solid ${n === 1 ? "rgba(255,68,68,0.4)" : "rgba(255,68,68,0.2)"}`,
                      borderRadius: 8,
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 10,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span style={{ color: "#555" }}>cliente_garcia · $12.500 · 14/03</span>
                    <span style={{ color: "#ff4444", fontSize: 9 }}>#{n}</span>
                  </div>
                ))}
                <div style={{ fontSize: 9, color: "#ff4444", fontFamily: "'Space Mono', monospace", marginTop: 2 }}>
                  ⚠ REGISTRO DUPLICADO
                </div>
              </div>
            )}

            {slide.visualType === "no_data" && (
              <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 6 }}>
                {[["CONVERSIÓN", "???"], ["COSTO/LEAD", "???"], ["ROI", "???"]].map(([label, val]) => (
                  <div
                    key={label}
                    style={{
                      padding: "8px 14px",
                      border: "1px solid rgba(255,68,68,0.2)",
                      borderRadius: 8,
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 10,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span style={{ color: "#555" }}>{label}</span>
                    <span style={{ color: "#ff4444" }}>{val}</span>
                  </div>
                ))}
              </div>
            )}

            <div style={{ position: "absolute", bottom: 20, left: 36, display: "flex", gap: 4 }}>
              {SLIDES.map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: i === current ? 16 : 4, height: 4, borderRadius: 2,
                    background: i === current ? "#ff4444" : "rgba(255,255,255,0.15)",
                    transition: "all 0.3s ease",
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* SLIDE: Solution */}
        {slide.type === "solution" && (
          <div
            style={{
              position: "absolute", inset: 0,
              display: "flex", flexDirection: "column", justifyContent: "center",
              padding: "22px 28px",
            }}
          >
            <div
              style={{
                fontSize: 10, letterSpacing: "0.3em", color: "#00cc66",
                fontFamily: "'Space Mono', monospace", marginBottom: 10,
              }}
            >
              {slide.topLabel}
            </div>
            <div
              style={{
                fontSize: 22, fontWeight: 700, color: "#fff",
                marginBottom: 14, lineHeight: 1.3, whiteSpace: "pre-line",
              }}
            >
              {slide.title}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {slide.points.map((p, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 28, height: 28, borderRadius: "50%",
                      border: "1px solid #00cc66",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 10, color: "#00cc66",
                      fontFamily: "'Space Mono', monospace", flexShrink: 0,
                    }}
                  >
                    0{i + 1}
                  </div>
                  <span style={{ fontSize: 16, fontWeight: 400, color: "#ddd" }}>{p.text}</span>
                </div>
              ))}
            </div>
            <div style={{ position: "absolute", bottom: 20, left: 36, display: "flex", gap: 4 }}>
              {SLIDES.map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: i === current ? 16 : 4, height: 4, borderRadius: 2,
                    background: i === current ? "#00cc66" : "rgba(255,255,255,0.15)",
                    transition: "all 0.3s ease",
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* SLIDE: Before/After */}
        {slide.type === "beforeafter" && (
          <div
            style={{
              position: "absolute", inset: 0,
              display: "flex", flexDirection: "column", justifyContent: "center",
              padding: "32px 32px",
            }}
          >
            <div
              style={{
                fontSize: 10, letterSpacing: "0.3em", color: "#00cc66",
                fontFamily: "'Space Mono', monospace", marginBottom: 16,
              }}
            >
              {slide.topLabel}
            </div>
            <div style={{ display: "flex", gap: 16 }}>
              <div
                style={{
                  flex: 1, padding: "20px 16px",
                  border: "1px solid rgba(255,68,68,0.3)", borderRadius: 8,
                  background: "rgba(255,68,68,0.03)",
                }}
              >
                <div
                  style={{
                    fontSize: 10, letterSpacing: "0.2em", color: "#ff4444",
                    fontFamily: "'Space Mono', monospace", marginBottom: 18, textAlign: "center",
                  }}
                >
                  {slide.before.label}
                </div>
                {slide.before.metrics.map((m, i) => (
                  <div
                    key={i}
                    style={{
                      textAlign: "center",
                      marginBottom: i < 2 ? 16 : 0, paddingBottom: i < 2 ? 16 : 0,
                      borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.05)" : "none",
                    }}
                  >
                    <div style={{ fontSize: 28, fontWeight: 700, color: "#ff4444", lineHeight: 1 }}>{m.value}</div>
                    <div style={{ fontSize: 9, color: "#666", marginTop: 4, fontFamily: "'Space Mono', monospace", letterSpacing: "0.1em" }}>{m.label}</div>
                  </div>
                ))}
              </div>
              <div
                style={{
                  flex: 1, padding: "20px 16px",
                  border: "1px solid rgba(0,204,102,0.3)", borderRadius: 8,
                  background: "rgba(0,204,102,0.03)",
                }}
              >
                <div
                  style={{
                    fontSize: 10, letterSpacing: "0.2em", color: "#00cc66",
                    fontFamily: "'Space Mono', monospace", marginBottom: 18, textAlign: "center",
                  }}
                >
                  {slide.after.label}
                </div>
                {slide.after.metrics.map((m, i) => (
                  <div
                    key={i}
                    style={{
                      textAlign: "center",
                      marginBottom: i < 2 ? 16 : 0, paddingBottom: i < 2 ? 16 : 0,
                      borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.05)" : "none",
                    }}
                  >
                    <div style={{ fontSize: 28, fontWeight: 700, color: "#00cc66", lineHeight: 1 }}>{m.value}</div>
                    <div style={{ fontSize: 9, color: "#666", marginTop: 4, fontFamily: "'Space Mono', monospace", letterSpacing: "0.1em" }}>{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ position: "absolute", bottom: 20, left: 36, display: "flex", gap: 4 }}>
              {SLIDES.map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: i === current ? 16 : 4, height: 4, borderRadius: 2,
                    background: i === current ? "#00cc66" : "rgba(255,255,255,0.15)",
                    transition: "all 0.3s ease",
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* SLIDE: CTA */}
        {slide.type === "cta" && (
          <div
            style={{
              position: "absolute", inset: 0,
              display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",
              padding: "22px 28px", textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: 10, letterSpacing: "0.3em", color: "#555",
                fontFamily: "'Space Mono', monospace", marginBottom: 14,
              }}
            >
              SOLVIFY LABS
            </div>
            <div
              style={{
                fontSize: 24, fontWeight: 700, color: "#fff",
                lineHeight: 1.3, whiteSpace: "pre-line", marginBottom: 10,
              }}
            >
              {slide.title}
            </div>
            <div
              style={{
                fontSize: 14, fontWeight: 300, color: "#888",
                lineHeight: 1.5, whiteSpace: "pre-line", marginBottom: 16,
              }}
            >
              {slide.subtitle}
            </div>
            <div
              style={{
                padding: "12px 28px",
                border: "1px solid #fff", borderRadius: 50,
                fontSize: 13, fontWeight: 600, color: "#fff",
                letterSpacing: "0.03em", cursor: "pointer",
                marginBottom: 12,
              }}
            >
              {slide.ctaText}
            </div>
            <div style={{ fontSize: 10, color: "#555", fontFamily: "'Space Mono', monospace", letterSpacing: "0.15em" }}>
              {slide.bottomNote}
            </div>
            <StarDecor style={{ position: "absolute", top: 110, right: 30 }} />
            <StarDecor style={{ position: "absolute", bottom: 55, left: 50 }} />
          </div>
        )}
      </div>

      {/* Navigation */}
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <button
          onClick={() => goTo(current - 1)}
          disabled={current === 0}
          style={{
            width: 40, height: 40, borderRadius: "50%",
            border: "1px solid",
            borderColor: current === 0 ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.3)",
            background: "transparent",
            color: current === 0 ? "rgba(255,255,255,0.2)" : "#fff",
            fontSize: 18,
            cursor: current === 0 ? "default" : "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >←</button>

        <div
          style={{
            fontFamily: "'Space Mono', monospace", fontSize: 12,
            color: "#666", letterSpacing: "0.1em", minWidth: 60, textAlign: "center",
          }}
        >
          {current + 1} / {SLIDES.length}
        </div>

        <button
          onClick={() => goTo(current + 1)}
          disabled={current === SLIDES.length - 1}
          style={{
            width: 40, height: 40, borderRadius: "50%",
            border: "1px solid",
            borderColor: current === SLIDES.length - 1 ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.3)",
            background: "transparent",
            color: current === SLIDES.length - 1 ? "rgba(255,255,255,0.2)" : "#fff",
            fontSize: 18,
            cursor: current === SLIDES.length - 1 ? "default" : "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >→</button>
      </div>

      {/* Export button */}
      <button
        onClick={exportSlides}
        disabled={exporting}
        style={{
          padding: "10px 24px", borderRadius: 8,
          border: "1px solid rgba(255,255,255,0.2)",
          background: exporting ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.08)",
          color: exporting ? "#666" : "#fff",
          fontSize: 12, fontFamily: "'Space Mono', monospace", letterSpacing: "0.08em",
          cursor: exporting ? "default" : "pointer",
        }}
      >
        {exporting ? "EXPORTANDO..." : "EXPORTAR SLIDES →"}
      </button>

      {/* Slide labels */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
        {["Hook", "Fuga #1", "Fuga #2", "Fuga #3", "Solución", "CTA"].map((label, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            style={{
              padding: "4px 10px", borderRadius: 20, border: "none",
              background: i === current ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.04)",
              color: i === current ? "#fff" : "#555",
              fontSize: 10, fontFamily: "'Space Mono', monospace", letterSpacing: "0.05em",
              cursor: "pointer",
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
