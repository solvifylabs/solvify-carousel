"use client";
import { useState, useRef } from "react";

// ─── Solvify Design Tokens v2 ─────────────────────────────────────────────────
const T = {
  // Backgrounds — dark charcoal with subtle warm purple tint
  bgBody:     "#0c0b0f",
  bgSlide:    "#100f14",
  bgCard:     "#1a1824",
  bgGlass:    "rgba(255,255,255,0.025)",

  // Borders
  borderSlide:"rgba(255,255,255,0.07)",
  separator:  "#252330",

  // Accents (Solvify brand)
  blue:       "#0a84ff",
  red:        "#ff453a",
  green:      "#30d158",
  white:      "#ffffff",

  // Text hierarchy
  textPrimary:"#ffffff",
  textSecond: "rgba(235,235,245,0.85)",
  textThird:  "rgba(235,235,245,0.50)",

  // Typography
  // Display: Syne — geometric, heavy numerals, strong visual punch for big numbers
  // Body: Plus Jakarta Sans — humanist grotesque, warm & readable at small sizes
  // Mono: Space Mono — technical labels
  fontDisplay:"Space Grotesk, sans-serif",
  fontMain:   "'Plus Jakarta Sans', 'Inter', sans-serif",
  fontMono:   "'Space Mono', monospace",

  radius:     "18px",
};
// ─────────────────────────────────────────────────────────────────────────────
import html2canvas from "html2canvas";

const SLIDES = [
  {
    color: T.blue,
    type: "hook",
    topLabel: "SOLVIFY LABS",
    bigNumber: "19",
    unit: "días al año",
    mainText: "pierde el empleado promedio en tareas repetitivas que podrían automatizarse.",
    bottomText: "¿Cuánto le está costando eso a tu negocio?",
  },
  {
    color: T.red,
    type: "problem",
    topLabel: "EL PROBLEMA",
    intro: "Cada semana, tu equipo gasta tiempo en:",
    listWithHours: [
      { task: "Planillas y Excel", hours: "3 hs" },
      { task: "Emails de rutina", hours: "2.5 hs" },
      { task: "Buscar y organizar archivos", hours: "1.5 hs" },
      { task: "Copiar y pegar datos", hours: "1.5 hs" },
    ],
    remate: "Son casi 9 horas. Cada semana. Por persona.",
  },
  {
    color: T.red,
    type: "cost",
    topLabel: "EL COSTO REAL",
    intro: "Esas horas tienen un precio.",
    desarrollo: "Si tu equipo tiene 5 personas y cada una pierde 4 horas semanales en tareas repetitivas...",
    calculo: "Son +1.000 horas al año que tu negocio paga sin retorno.",
    remate: "¿Cuánto vale una hora de tu equipo?",
  },
  {
    color: T.green,
    type: "insight",
    topLabel: "LO QUE CAMBIA",
    bigNumber: "3.6 hs",
    statText: "por semana recupera cada empleado cuando se automatizan sus tareas repetitivas.",
    intro: "Ese tiempo liberado va a:",
    listPositive: [
      "Atender mejor a los clientes",
      "Pensar en estrategia y crecimiento",
      "Cerrar más ventas",
      "Reducir errores costosos",
    ],
  },
  {
    color: T.blue,
    type: "reframe",
    topLabel: "LA REALIDAD",
    negaciones: [
      "No necesitás cambiar todos tus procesos.",
      "No necesitás un equipo de IT.",
      "No necesitás meses de trabajo.",
    ],
    remate: "Con identificar 2 o 3 tareas clave\nya empezás a recuperar tiempo\ndesde la primera semana.",
  },
  {
    color: T.blue,
    type: "cta",
    topLabel: "SOLVIFY LABS",
    title: "¿Dónde se va el tiempo\nen tu negocio?",
    subtitle: "En una llamada gratis\nlo analizamos juntos.",
    ctaText: "Link en bio →",
    bottomNote: "Sin compromiso",
  },
];

const LOGO_SRC = "/solvify-removebg-preview.png";

const SolvifyLogo = ({ size = 38 }) => (
  <img src={LOGO_SRC} alt="Solvify Labs" width={size} height={size} style={{ objectFit: "contain" }} />
);

const StarDecor = ({ style }) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{ opacity: 0.2, ...style }}>
    <path d="M8 0 L9.5 6.5 L16 8 L9.5 9.5 L8 16 L6.5 9.5 L0 8 L6.5 6.5 Z" fill="white" />
  </svg>
);

// Progress dots — shared across slides
const Dots = ({ current, slides, color }) => (
  <div style={{ position: "absolute", bottom: 18, left: 32, display: "flex", gap: 5, alignItems: "center" }}>
    {slides.map((_, i) => (
      <div
        key={i}
        style={{
          width: i === current ? 20 : 5,
          height: 5,
          borderRadius: 3,
          background: i === current ? color : "rgba(255,255,255,0.12)",
          transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)",
        }}
      />
    ))}
  </div>
);

// Top label — shared
const TopLabel = ({ text, color }) => (
  <div
    style={{
      fontSize: 9,
      letterSpacing: "0.35em",
      color,
      fontFamily: T.fontMono,
      marginBottom: 12,
      textTransform: "uppercase",
      opacity: 0.85,
    }}
  >
    {text}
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
        backgroundColor: "#100f14",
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
        gap: 20,
        padding: "32px 0 40px",
        fontFamily: T.fontMain,
        background: `radial-gradient(ellipse 80% 50% at 50% 0%, #1a1030 0%, ${T.bgBody} 65%)`,
        minHeight: "100vh",
        justifyContent: "center",
      }}
    >
      {/* Font imports — Syne + Space Grotesk + Plus Jakarta Sans + Space Mono */}
      <link
        href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Space+Grotesk:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
        rel="stylesheet"
      />

      {/* Slide Container — 360×360, 1:1 for stories/carousels */}
      <div
        ref={slideRef}
        style={{
          width: 360,
          height: 360,
          background: T.bgSlide,
          borderRadius: T.radius,
          position: "relative",
          overflow: "hidden",
          flexShrink: 0,
          border: `1px solid ${T.borderSlide}`,
          boxShadow: `0 0 0 1px rgba(255,255,255,0.03), 0 20px 80px rgba(0,0,0,0.7), 0 0 60px ${slide.color}12`,
          transition: "box-shadow 0.4s ease",
        }}
      >
        {/* Subtle grid */}
        <svg
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          width="100%"
          height="100%"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse">
              <path d="M 36 0 L 0 0 0 36" fill="none" stroke={`${slide.color}08`} strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Corner accents — more refined */}
        <div style={{ position: "absolute", top: 18, left: 18, width: 16, height: 16, borderTop: `1.5px solid ${slide.color}60`, borderLeft: `1.5px solid ${slide.color}60` }} />
        <div style={{ position: "absolute", bottom: 18, right: 18, width: 16, height: 16, borderBottom: `1.5px solid ${slide.color}60`, borderRight: `1.5px solid ${slide.color}60` }} />

        {/* Subtle color glow at top */}
        <div
          style={{
            position: "absolute",
            top: -40,
            left: "50%",
            transform: "translateX(-50%)",
            width: 180,
            height: 80,
            background: `radial-gradient(ellipse, ${slide.color}18 0%, transparent 70%)`,
            pointerEvents: "none",
          }}
        />

        {/* Logo watermark */}
        <div style={{ position: "absolute", top: 16, right: 16, zIndex: 10, opacity: 0.85 }}>
          <SolvifyLogo size={38} />
        </div>

        {/* ── SLIDE: Hook ──────────────────────────────────────────── */}
        {slide.type === "hook" && (
          <div
            style={{
              position: "absolute", inset: 0,
              display: "flex", flexDirection: "column", justifyContent: "center",
              padding: "24px 30px",
            }}
          >
            <TopLabel text={slide.topLabel} color={slide.color} />

            {/* Big number — Syne 800 for geometric punch */}
            <div
              style={{
                fontSize: 88,
                fontWeight: 700,
                fontFamily: T.fontDisplay,
                color: T.textPrimary,
                lineHeight: 1,
                marginBottom: 4,
                letterSpacing: "-0.04em",
              }}
            >
              {slide.bigNumber}
            </div>

            {slide.unit && (
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 500,
                  color: slide.color,
                  letterSpacing: "0.12em",
                  marginBottom: 14,
                  fontFamily: T.fontMono,
                  textTransform: "uppercase",
                }}
              >
                {slide.unit}
              </div>
            )}

            <div
              style={{
                fontSize: 14,
                fontWeight: 400,
                color: T.textSecond,
                lineHeight: 1.55,
                whiteSpace: "pre-line",
                marginBottom: 16,
              }}
            >
              {slide.mainText}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 20, height: 1, background: `linear-gradient(90deg, ${slide.color}, transparent)` }} />
              <span style={{ fontSize: 12, fontWeight: 500, color: slide.color, letterSpacing: "0.04em" }}>
                {slide.bottomText}
              </span>
            </div>

            <StarDecor style={{ position: "absolute", bottom: 48, right: 48 }} />
            <div
              style={{
                position: "absolute", bottom: 20, right: 48,
                display: "flex", alignItems: "center", gap: 4,
                fontSize: 8, color: T.textThird, fontFamily: T.fontMono, letterSpacing: "0.15em",
              }}
            >
              DESLIZÁ →
            </div>
          </div>
        )}

        {/* ── SLIDE: Problem ───────────────────────────────────────── */}
        {slide.type === "problem" && (
          <div
            style={{
              position: "absolute", inset: 0,
              display: "flex", flexDirection: "column", justifyContent: "center",
              padding: "24px 30px",
            }}
          >
            <TopLabel text={slide.topLabel} color={slide.color} />

            <div style={{ fontSize: 13, fontWeight: 400, color: T.textThird, marginBottom: 16, lineHeight: 1.5 }}>
              {slide.intro}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 0, marginBottom: 18 }}>
              {slide.listWithHours.map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    padding: "10px 0",
                    borderBottom: `1px solid ${T.separator}`,
                  }}
                >
                  <span style={{ fontSize: 13, fontWeight: 400, color: T.textSecond }}>{item.task}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: slide.color, fontFamily: T.fontMono }}>{item.hours}</span>
                </div>
              ))}
            </div>

            <div style={{ fontSize: 17, fontWeight: 600, color: T.textPrimary, lineHeight: 1.35 }}>
              {slide.remate}
            </div>

            <Dots current={current} slides={SLIDES} color={slide.color} />
          </div>
        )}

        {/* ── SLIDE: Cost ──────────────────────────────────────────── */}
        {slide.type === "cost" && (
          <div
            style={{
              position: "absolute", inset: 0,
              display: "flex", flexDirection: "column", justifyContent: "center",
              padding: "24px 32px",
            }}
          >
            <TopLabel text={slide.topLabel} color={slide.color} />

            <div style={{ fontSize: 13, fontWeight: 400, color: T.textThird, marginBottom: 14, lineHeight: 1.55 }}>
              {slide.intro}
            </div>

            <div
              style={{
                fontSize: 13, fontWeight: 400, color: T.textSecond,
                marginBottom: 14, lineHeight: 1.6,
                borderLeft: `2px solid ${slide.color}50`, paddingLeft: 14,
              }}
            >
              {slide.desarrollo}
            </div>

            {/* Stat — bold but not display-size, long sentence needs to breathe */}
            <div
              style={{
                fontSize: 16,
                fontFamily: T.fontMain,
                fontWeight: 700,
                color: T.textPrimary,
                lineHeight: 1.5,
                marginBottom: 14,
              }}
            >
              {slide.calculo}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 20, height: 1, background: `linear-gradient(90deg, ${slide.color}, transparent)` }} />
              <span style={{ fontSize: 12, fontWeight: 500, color: slide.color, letterSpacing: "0.03em" }}>
                {slide.remate}
              </span>
            </div>

            <Dots current={current} slides={SLIDES} color={slide.color} />
          </div>
        )}

        {/* ── SLIDE: Insight ───────────────────────────────────────── */}
        {slide.type === "insight" && (
          <div
            style={{
              position: "absolute", inset: 0,
              display: "flex", flexDirection: "column", justifyContent: "center",
              padding: "20px 30px",
            }}
          >
            <TopLabel text={slide.topLabel} color={slide.color} />

            {slide.bigNumber && (
              <div style={{ marginBottom: 12 }}>
                {/* Big number in Space Grotesk — colored */}
                <div
                  style={{
                    fontSize: 62,
                    fontFamily: T.fontDisplay,
                    fontWeight: 800,
                    color: slide.color,
                    lineHeight: 1,
                    letterSpacing: "-0.04em",
                  }}
                >
                  {slide.bigNumber}
                </div>
                <div style={{ fontSize: 12, fontWeight: 400, color: T.textThird, marginTop: 8, lineHeight: 1.45 }}>
                  {slide.statText}
                </div>
              </div>
            )}

            <div
              style={{
                fontSize: 12, fontWeight: 400, color: T.textThird,
                marginBottom: 10, lineHeight: 1.45,
                borderTop: `1px solid ${T.separator}`, paddingTop: 12,
              }}
            >
              {slide.intro}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              {slide.listPositive.map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <span style={{ color: slide.color, fontSize: 12, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>✓</span>
                  <span style={{ fontSize: 13, fontWeight: 400, color: T.textSecond, lineHeight: 1.4 }}>{item}</span>
                </div>
              ))}
            </div>

            <Dots current={current} slides={SLIDES} color={slide.color} />
          </div>
        )}

        {/* ── SLIDE: Reframe ───────────────────────────────────────── */}
        {slide.type === "reframe" && (
          <div
            style={{
              position: "absolute", inset: 0,
              display: "flex", flexDirection: "column", justifyContent: "center",
              padding: "24px 32px",
            }}
          >
            <TopLabel text={slide.topLabel} color={T.textThird} />

            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 22 }}>
              {slide.negaciones.map((line, i) => (
                <div key={i} style={{ fontSize: 15, fontWeight: 400, color: T.textSecond, lineHeight: 1.35 }}>
                  <span style={{ fontWeight: 700, color: T.textPrimary }}>No necesitás</span>
                  <span>{line.replace("No necesitás", "")}</span>
                </div>
              ))}
            </div>

            <div
              style={{
                borderTop: `1px solid ${T.separator}`,
                paddingTop: 18,
                fontSize: 15,
                fontFamily: T.fontDisplay,
                fontWeight: 700,
                color: T.textPrimary,
                lineHeight: 1.55,
                whiteSpace: "pre-line",
              }}
            >
              {slide.remate}
            </div>

            <Dots current={current} slides={SLIDES} color={slide.color} />
          </div>
        )}

        {/* ── SLIDE: CTA ───────────────────────────────────────────── */}
        {slide.type === "cta" && (
          <div
            style={{
              position: "absolute", inset: 0,
              display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",
              padding: "24px 28px", textAlign: "center",
            }}
          >
            <TopLabel text="SOLVIFY LABS" color={slide.color} />

            <div
              style={{
                fontSize: 19,
                fontFamily: T.fontDisplay,
                fontWeight: 800,
                color: T.textPrimary,
                lineHeight: 1.25,
                whiteSpace: "pre-line",
                marginBottom: 12,
                letterSpacing: "-0.02em",
              }}
            >
              {slide.title}
            </div>

            <div
              style={{
                fontSize: 14, fontWeight: 400, color: T.textSecond,
                lineHeight: 1.55, whiteSpace: "pre-line", marginBottom: 20,
              }}
            >
              {slide.subtitle}
            </div>

            {/* CTA pill */}
            <div
              style={{
                padding: "11px 28px",
                background: slide.color,
                borderRadius: 50,
                fontSize: 13, fontWeight: 600, color: T.white,
                letterSpacing: "0.02em", cursor: "pointer",
                marginBottom: 12,
                boxShadow: `0 0 24px ${slide.color}40`,
              }}
            >
              {slide.ctaText}
            </div>

            <div style={{ fontSize: 9, color: T.textThird, fontFamily: T.fontMono, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              {slide.bottomNote}
            </div>

            <StarDecor style={{ position: "absolute", top: 108, right: 30, opacity: 0.15 }} />
            <StarDecor style={{ position: "absolute", bottom: 55, left: 52, opacity: 0.15 }} />
          </div>
        )}
      </div>

      {/* ── Navigation ─────────────────────────────────────────────── */}
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <button
          onClick={() => goTo(current - 1)}
          disabled={current === 0}
          style={{
            width: 38, height: 38, borderRadius: "50%",
            border: `1px solid ${current === 0 ? "rgba(255,255,255,0.08)" : slide.color + "50"}`,
            background: current === 0 ? "transparent" : `${slide.color}10`,
            color: current === 0 ? T.textThird : T.textPrimary,
            fontSize: 16, cursor: current === 0 ? "default" : "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "all 0.2s ease",
          }}
        >←</button>

        <div
          style={{
            fontFamily: T.fontMono, fontSize: 11,
            color: T.textThird, letterSpacing: "0.12em", minWidth: 52, textAlign: "center",
          }}
        >
          {current + 1} / {SLIDES.length}
        </div>

        <button
          onClick={() => goTo(current + 1)}
          disabled={current === SLIDES.length - 1}
          style={{
            width: 38, height: 38, borderRadius: "50%",
            border: `1px solid ${current === SLIDES.length - 1 ? "rgba(255,255,255,0.08)" : slide.color + "50"}`,
            background: current === SLIDES.length - 1 ? "transparent" : `${slide.color}10`,
            color: current === SLIDES.length - 1 ? T.textThird : T.textPrimary,
            fontSize: 16, cursor: current === SLIDES.length - 1 ? "default" : "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "all 0.2s ease",
          }}
        >→</button>
      </div>

      {/* ── Export button ───────────────────────────────────────────── */}
      <button
        onClick={exportSlides}
        disabled={exporting}
        style={{
          padding: "10px 26px", borderRadius: 50,
          border: exporting ? `1px solid rgba(255,255,255,0.08)` : "none",
          background: exporting ? "transparent" : T.blue,
          color: exporting ? T.textThird : T.white,
          fontSize: 11, fontFamily: T.fontMono, letterSpacing: "0.1em",
          cursor: exporting ? "default" : "pointer",
          boxShadow: exporting ? "none" : "0 0 20px rgba(10,132,255,0.3)",
          transition: "all 0.2s ease",
        }}
      >
        {exporting ? "EXPORTANDO..." : "EXPORTAR SLIDES →"}
      </button>

      {/* ── Slide labels ────────────────────────────────────────────── */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center" }}>
        {["Hook", "Problema", "Costo", "Insight", "Reencuadre", "CTA"].map((label, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            style={{
              padding: "5px 12px", borderRadius: 20,
              border: i === current ? "none" : `1px solid rgba(255,255,255,0.08)`,
              background: i === current ? SLIDES[i].color : "transparent",
              color: i === current ? T.white : T.textThird,
              fontSize: 10, fontFamily: T.fontMono, letterSpacing: "0.06em",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
