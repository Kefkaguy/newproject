"use client";
import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  AnimatePresence,
} from "framer-motion";
import Link from "next/link";
import { useEffect } from "react";

// ─── THEMES (identical to main site) ─────────────────────────────────────────
const THEMES = {
  light: {
    bg: "#F5EDD6",
    bgAlt: "#EDE3C8",
    bgCard: "#FAF5E9",
    bgInvert: "#1C1812",
    surface: "#FFFCF4",
    border: "#D9CDB0",
    borderSub: "#E8DFC8",
    ink: "#1C1812",
    inkMid: "#4A3F2C",
    inkMuted: "#8A7A5E",
    gold: "#A87C20",
    goldHov: "#C49535",
    goldPale: "#F0E0B0",
    navBg: "rgba(245,237,214,0.92)",
    invertInk: "#F5EDD6",
    invertMuted: "#A09070",
  },
  dark: {
    bg: "#0C0B09",
    bgAlt: "#0F0D0A",
    bgCard: "#131109",
    bgInvert: "#F5EDD6",
    surface: "#1A1710",
    border: "#2A2620",
    borderSub: "#1F1C16",
    ink: "#F0E8D4",
    inkMid: "#C4B898",
    inkMuted: "#7A6E55",
    gold: "#C4982A",
    goldHov: "#E0B84A",
    goldPale: "#2A2210",
    navBg: "rgba(12,11,9,0.92)",
    invertInk: "#1C1812",
    invertMuted: "#6B5C42",
  },
};

// ─── UTIL ─────────────────────────────────────────────────────────────────────
function useInV() {
  const r = useRef(null);
  const v = useInView(r, { once: true, margin: "-60px" });
  return [r, v];
}
function In({ children, d = 0, y = 28, x = 0 }) {
  const [ref, v] = useInV();
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y, x }}
      animate={v ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.8, delay: d, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}
function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

// ─── DATA ─────────────────────────────────────────────────────────────────────
const TECHNOLOGIES = [
  {
    id: "01",
    name: "Low-Level Laser Therapy",
    short: "LLLT",
    icon: "◈",
    desc: "Sculpts and improves metabolism. Inserted in all handpieces for targeted fat reduction and tissue remodeling.",
  },
  {
    id: "02",
    name: "Bipolar Radiofrequency",
    short: "RF",
    icon: "◎",
    desc: "Boosts collagen production and tightens skin by simultaneously heating surface and deep skin layers.",
  },
  {
    id: "03",
    name: "Vacuum + Endodermic Massage",
    short: "Vacuum",
    icon: "◉",
    desc: "Improves lymphatic drainage and smooths skin with precise dynamic pulse calibration.",
  },
  {
    id: "04",
    name: "Mesospheric Activation",
    short: "Meso",
    icon: "⬡",
    desc: "Tones underlying muscle, improves overall skin health, and promotes circulation via 45 soft silicone spheres.",
  },
];

const HANDPIECES = [
  {
    name: "Roll",
    subtitle: "Body Handpiece",
    areas: "Back · Abdomen · Thighs · Buttocks",
    tech: ["Bipolar RF", "Vacuum", "LLLT Laser"],
    desc: "Vacuum-assisted bipolar motorised handpiece for reshaping body contour and improving cellulite. 4 types of dynamic pulses.",
    icon: "⬭",
  },
  {
    name: "Multipolar",
    subtitle: "Body Handpiece (Big & Medium)",
    areas: "Back · Abdomen · Thighs",
    tech: ["Bipolar RF", "Vacuum", "LLLT Laser", "Mesoporation"],
    desc: "Four-plus electrodes transmit a focused, uniform current for body slimming and muscle relaxation. Available in two sizes.",
    icon: "◈",
  },
  {
    name: "Multipolar",
    subtitle: "Face Handpiece",
    areas: "Forehead · Cheeks · Jaw · Neck",
    tech: ["Bipolar RF", "Vacuum", "LLLT Laser", "Mesoporation"],
    desc: "Lymphatic drainage and facial firming. 4 electrodes heat surface and deep skin layers. 3 types of dynamic pulses.",
    icon: "◇",
  },
  {
    name: "Mesosphere",
    subtitle: "Body Handpiece",
    areas: "Total Body",
    tech: ["Compressive Microvibration"],
    desc: "45 soft silicone spheres deliver microvibration for lymphatic drainage, detox action, oedema reduction, and tissue oxygenation.",
    icon: "⬡",
  },
];

const CELLULITE_STAGES = [
  {
    n: "01",
    name: "Stage 1 — Edema",
    desc: "Capillary membrane is altered. Plasma leaks into the interstitial space, causing stagnation and swelling.",
    severity: "Early",
  },
  {
    n: "02",
    name: "Stage 2 — Hypoxia",
    desc: "Edema prevents cellular respiration. Clots form, toxins stagnate, and a strong inflammatory response follows.",
    severity: "Moderate",
  },
  {
    n: "03",
    name: "Stage 3 — Sclerosis",
    desc: "Collagen fibers encapsulate degenerate fat cells. Classic orange-peel effect, painful to the touch.",
    severity: "Advanced",
  },
  {
    n: "04",
    name: "Stage 4 — Fibrosis",
    desc: "Collagen adheres to muscles. Characteristic 'mattress' or 'quilt' skin appearance. Typically irreversible.",
    severity: "Severe",
  },
];

const TREATMENT_PLANS = [
  {
    condition: "Stage 2–3 Cellulite",
    sessions: "12–18",
    plan: "Begin with 3–6 Mesosphere treatments (1–2×/week) to break down cellulite, then transition to Cellulite Protocols under Beauty.",
    icon: "◈",
  },
  {
    condition: "Excess Skin Laxity",
    sessions: "12–24",
    plan: "12–18 Skin Tightening protocols. New collagen formation takes 90–120 days — results continue improving post-treatment.",
    icon: "◎",
  },
  {
    condition: "Excess Fat",
    sessions: "12–24",
    plan: "12–18 Fat Reduction protocols under Beauty. Up to 24 sessions for optimal contouring results.",
    icon: "◉",
  },
];

const CONSULTATION_STEPS = [
  { n: "01", title: "Visual Test", desc: "Identify excess fat pockets, cellulite, and skin laxity. Assess skin tone and elasticity to determine suitable treatments." },
  { n: "02", title: "Pinch Test", desc: "Differentiate fat from loose skin. Feel for uneven heat distribution, poor circulation, and assess snap-back elasticity." },
  { n: "03", title: "Dimple Test", desc: "If dimples remain when skin is lifted — cellulite. If they smooth out — skin laxity. Critical for treatment selection." },
  { n: "04", title: "Before Photos", desc: "Consistent lighting, neutral background, genie pose, front/side/back angles. No filters. These anchor progress tracking." },
];

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function TShapePage() {
  
  const [theme, setTheme] = useState("light");
  const [navOpen, setNavOpen] = useState(false);
  const [activeHandpiece, setActiveHandpiece] = useState(0);
  const T = THEMES[theme];

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const titleOp = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
useEffect(() => {
  document.body.style.background = THEMES[theme].bg;
}, [theme]);
  const nav = ["Technology", "Treatments", "Consultation", "Results", "Book"];
  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  return (
    <motion.div
  style={{
    background: T.bg,
    color: T.ink,
    transition: "background 0.3s ease, color 0.3s ease"
  }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Libre+Caslon+Display&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth}
        a{text-decoration:none;color:inherit}
        ::-webkit-scrollbar{width:3px}
        ::-webkit-scrollbar-thumb{background:#C4982A}
        .disp{font-family:'Libre Caslon Display',Georgia,serif}
        .nav-desk{display:flex}
        .nav-mob{display:none}
        @media(max-width:860px){
          .nav-desk{display:none!important}
          .nav-mob{display:flex!important}
          .hero-title{font-size:clamp(42px,11vw,80px)!important}
          .pad{padding:80px 24px!important}
          .two-col{grid-template-columns:1fr!important;gap:48px!important}
          .three-col{grid-template-columns:1fr!important}
          .four-col{grid-template-columns:1fr 1fr!important}
          .hp-grid{grid-template-columns:1fr!important}
          .stat-row{flex-direction:column!important;gap:20px!important}
          .footer-row{flex-direction:column!important;gap:16px!important;align-items:flex-start!important}
          .stage-grid{grid-template-columns:1fr 1fr!important}
          .plan-grid{grid-template-columns:1fr!important}
          .hero-btns{flex-direction:column!important}
          .hero-btns a{text-align:center!important}
        }
        @media(max-width:520px){
          .four-col{grid-template-columns:1fr!important}
          .stage-grid{grid-template-columns:1fr!important}
        }
      `}</style>

      {/* ── NAV ─────────────────────────────────────────── */}
      <motion.nav
        animate={{ background: T.navBg, borderColor: T.border }}
        transition={{ duration: 0.4 }}
        style={{ position: "fixed", top: 0, insetInline: 0, zIndex: 100, borderBottom: "1px solid", backdropFilter: "blur(20px)" }}
      >
        <div style={{ maxWidth: 1360, margin: "0 auto", padding: "0 40px", height: 66, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          
          {/* logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 14, textDecoration: "none" }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: T.gold, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0
            }}>
              <span className="disp" style={{ color: "#fff", fontSize: 22, fontWeight: 500, lineHeight: 1 }}>G</span>
            </div>
            <div style={{ width: 1, height: 32, background: T.border, margin: "0 2px" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <div className="disp" style={{ fontSize: 16, letterSpacing: "0.01em", color: T.ink }}>Gold Care</div>
              <div style={{ fontSize: 10, letterSpacing: "0.18em", color: T.inkMuted, textTransform: "uppercase" }}>T‑Shape 2 Contouring</div>
            </div>
          </Link>

          {/* desktop links */}
          <div className="nav-desk" style={{ alignItems: "center", gap: 36 }}>
            {nav.map((n) => (
              <a key={n} href={`#${n.toLowerCase()}`}
                style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: T.inkMid, transition: "color .2s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = T.gold)}
                onMouseLeave={(e) => (e.currentTarget.style.color = T.inkMid)}
              >{n}</a>
            ))}
          </div>

          {/* right actions */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <motion.button onClick={toggleTheme} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}
              animate={{ background: T.bgAlt, color: T.inkMid, borderColor: T.border }}
              transition={{ duration: 0.35 }}
              style={{ border: "1px solid", borderRadius: 40, padding: "8px 14px", cursor: "pointer", display: "flex", alignItems: "center", gap: 7, fontSize: 11 }}
            >
              <AnimatePresence mode="wait">
                <motion.span key={theme} initial={{ opacity: 0, rotate: -20 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 20 }} transition={{ duration: 0.2 }}>
                  {theme === "light" ? <MoonIcon /> : <SunIcon />}
                </motion.span>
              </AnimatePresence>
              <span style={{ letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500 }}>
                {theme === "light" ? "Dark" : "Light"}
              </span>
            </motion.button>

            <motion.a href="/" whileHover={{ scale: 1.04 }} className="nav-desk"
              animate={{ borderColor: T.border, color: T.inkMid }}
              transition={{ duration: 0.35 }}
              style={{ border: "1px solid", padding: "9px 18px", borderRadius: 40, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 500, display: "flex", alignItems: "center", gap: 6, transition: "border-color .2s, color .2s" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = T.gold; e.currentTarget.style.color = T.gold; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.inkMid; }}
            >← Main Site</motion.a>

            <motion.a href="tel:8183322233" whileHover={{ scale: 1.04 }} className="nav-desk"
              animate={{ background: T.gold }}
              transition={{ duration: 0.35 }}
              style={{ color: "#fff", padding: "9px 22px", borderRadius: 40, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 700, display: "flex" }}
            >(818) 332-2233</motion.a>

            <button className="nav-mob" onClick={() => setNavOpen((v) => !v)}
              style={{ background: "none", border: `1px solid ${T.border}`, borderRadius: 8, padding: "9px 12px", cursor: "pointer", flexDirection: "column", gap: 5, alignItems: "center" }}
            >
              <span style={{ display: "block", width: 20, height: 1.5, background: T.ink, borderRadius: 2 }} />
              <span style={{ display: "block", width: 20, height: 1.5, background: T.ink, borderRadius: 2 }} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {navOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              style={{ overflow: "hidden", borderTop: `1px solid ${T.border}`, background: T.bg, padding: "24px 32px", display: "flex", flexDirection: "column", gap: 20 }}
            >
              {nav.map((n) => (
                <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setNavOpen(false)}
                  style={{ fontSize: 13, letterSpacing: "0.13em", textTransform: "uppercase", color: T.inkMid }}>{n}</a>
              ))}
              <a href="tel:8183322233" style={{ color: T.gold, fontWeight: 700 }}>(818) 332-2233</a>
              <Link href="/" style={{ fontSize: 13, letterSpacing: "0.13em", textTransform: "uppercase", color: T.inkMuted }}>← Main Site</Link>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ── HERO ────────────────────────────────────────── */}
      <section ref={heroRef} style={{ minHeight: "100svh", position: "relative", display: "flex", alignItems: "center", overflow: "hidden", paddingTop: 66 }}>
        {/* ambient blobs */}
        <motion.div animate={{ opacity: theme === "light" ? 1 : 0.3 }} transition={{ duration: 0.5 }}
          style={{ position: "absolute", inset: 0, pointerEvents: "none",
            background: `radial-gradient(ellipse 70% 60% at 70% 35%, ${T.goldPale}, transparent 65%), radial-gradient(ellipse 40% 50% at 0% 90%, ${T.goldPale}88, transparent)` }} />

        {/* big ghost text */}
        <div className="disp" style={{ position: "absolute", right: "-3%", top: "50%", transform: "translateY(-50%)",
          fontSize: "clamp(80px,16vw,200px)", color: T.ink, opacity: 0.03, userSelect: "none", pointerEvents: "none", whiteSpace: "nowrap" }}>
          T-SHAPE 2
        </div>

        {/* decorative lines */}
        <div style={{ position: "absolute", top: 110, right: 44, display: "flex", flexDirection: "column", gap: 5, alignItems: "flex-end" }}>
          {[72, 44, 22].map((w, i) => (
            <motion.div key={i} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
              transition={{ delay: 1.3 + i * 0.1, duration: 0.5, ease: "easeOut" }}
              style={{ height: 1, width: w, background: T.gold, opacity: [1, 0.5, 0.25][i], transformOrigin: "right" }} />
          ))}
        </div>

        {/* FDA badge */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}
          style={{ position: "absolute", bottom: 40, right: 44, display: "flex", alignItems: "center", gap: 10 }}>
          <motion.div animate={{ borderColor: T.gold, color: T.gold }}
            style={{ border: "1px solid", borderRadius: "50%", width: 64, height: 64, display: "grid", placeItems: "center", flexDirection: "column" }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textAlign: "center", lineHeight: 1.3 }}>FDA<br /><span style={{ fontSize: 7, opacity: 0.7 }}>APPROVED</span></div>
          </motion.div>
        </motion.div>

        {/* location tag */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}
          style={{ position: "absolute", bottom: 40, left: 44, display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 1, height: 36, background: T.gold }} />
          <span style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: T.inkMuted }}>Gold Care · Glendale, CA</span>
        </motion.div>

        <motion.div style={{ y: titleY, opacity: titleOp, position: "relative", zIndex: 2, maxWidth: 1360, width: "100%", padding: "80px 44px 60px", margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.6 }}
            style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}>
            <div style={{ height: 1, width: 32, background: T.gold }} />
            <span style={{ fontSize: 10, letterSpacing: "0.24em", textTransform: "uppercase", color: T.gold, fontWeight: 500 }}>Advanced Body Contouring · Made in Italy</span>
          </motion.div>

          {["T‑Shape 2", "Body", "Contouring."].map((line, i) => (
            <div key={line} style={{ overflow: "hidden" }}>
              <motion.div className="disp hero-title"
                initial={{ y: "105%" }} animate={{ y: 0 }}
                transition={{ delay: 0.5 + i * 0.12, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                style={{ fontSize: "clamp(52px,8vw,118px)", lineHeight: 1.02, letterSpacing: "-0.02em",
                  color: i === 1 ? T.gold : T.ink, fontStyle: i === 1 ? "italic" : "normal" }}>
                {line}
              </motion.div>
            </div>
          ))}

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.7 }}
            style={{ marginTop: 44, display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 28 }}>
            <p style={{ fontSize: 16, lineHeight: 1.85, color: T.inkMuted, maxWidth: 430, fontWeight: 300 }}>
              Non-invasive FDA-approved technology combining four modalities for cellulite reduction, body sculpting, lymphatic drainage, and skin tightening — no surgery, no downtime.
            </p>
            <div className="hero-btns" style={{ display: "flex", gap: 12, flexShrink: 0 }}>
              <motion.a href="#book" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                style={{ background: T.ink, color: T.bgCard, padding: "14px 34px", borderRadius: 50, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 700 }}>
                Book a Consultation
              </motion.a>
              <motion.a href="#technology"
                style={{ border: `1px solid ${T.border}`, color: T.inkMid, padding: "14px 34px", borderRadius: 50, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 500, transition: "border-color .2s, color .2s" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = T.gold; e.currentTarget.style.color = T.gold; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.inkMid; }}>
                How It Works ↓
              </motion.a>
            </div>
          </motion.div>

          {/* stat strip */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.7 }}
            style={{ marginTop: 64, display: "flex", gap: 48, flexWrap: "wrap" }} className="stat-row">
            {[["4", "Combined Technologies"], ["FDA", "Approved Device"], ["90–120", "Days Full Collagen Response"], ["0", "Surgery Required"]].map(([n, l]) => (
              <div key={l}>
                <div className="disp" style={{ fontSize: 32, color: T.gold, lineHeight: 1 }}>{n}</div>
                <div style={{ fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: T.inkMuted, marginTop: 4 }}>{l}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ── TECHNOLOGY ──────────────────────────────────── */}
      <section id="technology">
        <motion.div animate={{ background: T.bgAlt, borderColor: T.border }} style={{ borderTop: "1px solid", borderBottom: "1px solid" }} transition={{ duration: 0.4 }}>
          <div className="pad" style={{ padding: "120px 44px", maxWidth: 1360, margin: "0 auto" }}>
            <In>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                <div style={{ height: 1, width: 28, background: T.gold }} />
                <span style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: T.gold, fontWeight: 500 }}>Core Technologies</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 24, alignItems: "flex-end", marginBottom: 64 }}>
                <h2 className="disp" style={{ fontSize: "clamp(32px,4vw,56px)", fontWeight: 400, lineHeight: 1.1, color: T.ink, maxWidth: 520 }}>
                  Four modalities. <em style={{ color: T.gold }}>One breakthrough.</em>
                </h2>
                <p style={{ fontSize: 14, lineHeight: 1.8, color: T.inkMuted, maxWidth: 300, fontWeight: 300 }}>
                  Scientifically proven by Pavia University. Each technology targets a different layer and mechanism for comprehensive results.
                </p>
              </div>
            </In>

            <div className="four-col" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
              {TECHNOLOGIES.map((t, i) => (
                <In key={t.id} d={i * 0.1}>
                  <motion.div whileHover={{ y: -6, boxShadow: `0 20px 50px ${T.gold}1A` }} transition={{ duration: 0.25 }}
                    animate={{ background: T.bgCard, borderColor: T.border }}
                    style={{ border: "1px solid", borderRadius: 22, padding: "36px 28px", height: "100%", display: "flex", flexDirection: "column" }}>
                    <div style={{ width: 48, height: 48, borderRadius: 14, background: T.goldPale, display: "grid", placeItems: "center", marginBottom: 18, fontSize: 20, color: T.gold }}>
                      {t.icon}
                    </div>
                    <div style={{ fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: T.gold, marginBottom: 6 }}>{t.short}</div>
                    <h3 className="disp" style={{ fontSize: 17, fontWeight: 400, color: T.ink, lineHeight: 1.3, marginBottom: 12 }}>{t.name}</h3>
                    <p style={{ fontSize: 13, lineHeight: 1.8, color: T.inkMuted, fontWeight: 300, flex: 1 }}>{t.desc}</p>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 18 }}>
                      <div style={{ width: 1, height: 20, background: T.gold }} />
                      <span className="disp" style={{ fontSize: 11, color: T.gold }}>0{i + 1}</span>
                    </div>
                  </motion.div>
                </In>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── HANDPIECES ──────────────────────────────────── */}
      <section id="treatments">
        <motion.div animate={{ background: T.surface }} transition={{ duration: 0.4 }}>
          <div className="pad" style={{ padding: "120px 44px", maxWidth: 1360, margin: "0 auto" }}>
            <In>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                <div style={{ height: 1, width: 28, background: T.gold }} />
                <span style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: T.gold, fontWeight: 500 }}>Handpieces & Protocols</span>
              </div>
              <h2 className="disp" style={{ fontSize: "clamp(32px,4vw,56px)", fontWeight: 400, lineHeight: 1.1, color: T.ink, marginBottom: 60 }}>
                The right tool <em style={{ color: T.gold }}>for every area.</em>
              </h2>
            </In>

            {/* tab selector */}
            <div style={{ display: "flex", gap: 8, marginBottom: 32, flexWrap: "wrap" }}>
              {HANDPIECES.map((hp, i) => (
                <motion.button key={i} onClick={() => setActiveHandpiece(i)}
                  animate={{ background: activeHandpiece === i ? T.gold : T.bgCard, color: activeHandpiece === i ? "#fff" : T.inkMid, borderColor: activeHandpiece === i ? T.gold : T.border }}
                  transition={{ duration: 0.2 }}
                  style={{ border: "1px solid", borderRadius: 50, padding: "9px 20px", cursor: "pointer", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 600 }}>
                  {hp.name} {hp.subtitle.includes("Face") ? "· Face" : hp.subtitle.includes("Meso") ? "· Meso" : `· ${i === 0 ? "Roll" : "Body"}`}
                </motion.button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div key={activeHandpiece}
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
                className="two-col"
                style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
                {/* info card */}
                <motion.div animate={{ background: T.bgCard, borderColor: T.border }}
                  style={{ border: "1px solid", borderRadius: 26, padding: "48px 44px", display: "flex", flexDirection: "column", gap: 0 }}>
                  <div style={{ fontSize: 64, color: T.gold, marginBottom: 16, lineHeight: 1 }}>{HANDPIECES[activeHandpiece].icon}</div>
                  <div style={{ fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: T.gold, marginBottom: 6 }}>{HANDPIECES[activeHandpiece].subtitle}</div>
                  <h3 className="disp" style={{ fontSize: 36, fontWeight: 400, color: T.ink, lineHeight: 1.1, marginBottom: 20 }}>{HANDPIECES[activeHandpiece].name}</h3>
                  <p style={{ fontSize: 15, lineHeight: 1.9, color: T.inkMuted, fontWeight: 300, marginBottom: 28 }}>{HANDPIECES[activeHandpiece].desc}</p>
                  <div style={{ height: 1, background: T.border, marginBottom: 22 }} />
                  <div style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: T.inkMuted, marginBottom: 10 }}>Treatable Areas</div>
                  <div className="disp" style={{ fontSize: 16, color: T.ink }}>{HANDPIECES[activeHandpiece].areas}</div>
                </motion.div>

                {/* tech tags */}
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <div style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: T.inkMuted, marginBottom: 4 }}>Technologies Used</div>
                  {HANDPIECES[activeHandpiece].tech.map((tech, i) => (
                    <motion.div key={tech}
                      initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                      animate2={{ background: T.bgCard, borderColor: T.borderSub }}
                      style={{ border: `1px solid ${T.borderSub}`, borderRadius: 16, padding: "20px 24px", display: "flex", alignItems: "center", gap: 16, background: T.bgCard }}>
                      <div style={{ width: 36, height: 36, borderRadius: 10, background: T.goldPale, display: "grid", placeItems: "center", flexShrink: 0 }}>
                        <span style={{ color: T.gold, fontSize: 14 }}>◆</span>
                      </div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600, color: T.ink }}>{tech}</div>
                      </div>
                    </motion.div>
                  ))}

                  <motion.div animate={{ background: T.bgInvert === T.bgCard ? T.bgAlt : T.bgCard, borderColor: T.gold }}
                    style={{ border: `1px solid ${T.gold}`, borderRadius: 16, padding: "24px 24px", marginTop: 8, background: T.bgCard }}>
                    <div style={{ fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: T.gold, marginBottom: 8 }}>Smart Connectivity</div>
                    <p style={{ fontSize: 13, lineHeight: 1.7, color: T.inkMuted, fontWeight: 300 }}>
                      Each handpiece is auto-recognised on the 15&quot; touchscreen. The system displays protocol, handpiece sequence, pathway indications, and cosmetic product guidance.
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </section>

      {/* ── CELLULITE STAGES ────────────────────────────── */}
      <section id="consultation">
        <motion.div animate={{ background: T.bgAlt, borderColor: T.border }} style={{ borderTop: "1px solid", borderBottom: "1px solid" }} transition={{ duration: 0.4 }}>
          <div className="pad" style={{ padding: "120px 44px", maxWidth: 1360, margin: "0 auto" }}>
            <In>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                <div style={{ height: 1, width: 28, background: T.gold }} />
                <span style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: T.gold, fontWeight: 500 }}>Understanding Cellulite</span>
              </div>
              <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start", marginBottom: 80 }}>
                <h2 className="disp" style={{ fontSize: "clamp(32px,4vw,56px)", fontWeight: 400, lineHeight: 1.1, color: T.ink }}>
                  Four stages, <em style={{ color: T.gold }}>one solution.</em>
                </h2>
                <p style={{ fontSize: 15, lineHeight: 1.9, color: T.inkMuted, fontWeight: 300, paddingTop: 8 }}>
                  Cellulite affects an estimated 90% of women. T‑Shape 2 addresses all four stages with targeted protocols — the earlier the stage, the more dramatic the reversal.
                </p>
              </div>
            </In>

            <div className="stage-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
              {CELLULITE_STAGES.map((s, i) => (
                <In key={s.n} d={i * 0.1}>
                  <motion.div whileHover={{ y: -5, boxShadow: `0 18px 44px ${T.gold}18` }} transition={{ duration: 0.25 }}
                    animate={{ background: T.bgCard, borderColor: T.border }}
                    style={{ border: "1px solid", borderRadius: 20, padding: "34px 28px", position: "relative", overflow: "hidden", height: "100%" }}>
                    {/* severity pill */}
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 6, borderRadius: 50, border: `1px solid ${T.gold}55`, padding: "4px 12px", marginBottom: 18 }}>
                      <div style={{ width: 5, height: 5, borderRadius: "50%", background: T.gold, opacity: 0.4 + i * 0.2 }} />
                      <span style={{ fontSize: 9, letterSpacing: "0.16em", textTransform: "uppercase", color: T.gold }}>{s.severity}</span>
                    </div>
                    {/* watermark number */}
                    <div className="disp" style={{ position: "absolute", right: -4, top: -8, fontSize: 80, color: T.ink, opacity: 0.04, userSelect: "none" }}>{s.n}</div>
                    <h3 className="disp" style={{ fontSize: 17, fontWeight: 400, color: T.ink, lineHeight: 1.3, marginBottom: 12 }}>{s.name}</h3>
                    <p style={{ fontSize: 13, lineHeight: 1.8, color: T.inkMuted, fontWeight: 300 }}>{s.desc}</p>
                  </motion.div>
                </In>
              ))}
            </div>

            {/* Consultation steps */}
            <div style={{ marginTop: 80 }}>
              <In>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 44 }}>
                  <div style={{ height: 1, width: 28, background: T.gold }} />
                  <span style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: T.gold, fontWeight: 500 }}>The Consultation Process</span>
                </div>
              </In>
              <div>
                {CONSULTATION_STEPS.map((step, i) => (
                  <In key={step.n} d={i * 0.08}>
                    <motion.div whileHover={{ x: 6 }} transition={{ duration: 0.2 }}
                      style={{ display: "flex", gap: 36, padding: "24px 0", borderTop: `1px solid ${T.borderSub}`, alignItems: "flex-start" }}>
                      <span className="disp" style={{ fontSize: 13, color: T.gold, minWidth: 24, paddingTop: 2 }}>{step.n}</span>
                      <div>
                        <div style={{ fontSize: 15, fontWeight: 600, color: T.ink, marginBottom: 5 }}>{step.title}</div>
                        <div style={{ fontSize: 13, color: T.inkMuted, lineHeight: 1.75 }}>{step.desc}</div>
                      </div>
                    </motion.div>
                  </In>
                ))}
                <div style={{ borderTop: `1px solid ${T.borderSub}` }} />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── TREATMENT PLANS ─────────────────────────────── */}
      <section id="results">
        <motion.div animate={{ background: T.bg }} transition={{ duration: 0.4 }} style={{ position: "relative", overflow: "hidden" }}>
          {/* decorative rings */}
          <div style={{ position: "absolute", left: "-12%", top: "50%", transform: "translateY(-50%)", width: "50vw", maxWidth: 600, height: "50vw", maxHeight: 600, borderRadius: "50%", border: `1px solid ${T.gold}22`, pointerEvents: "none" }} />
          <div style={{ position: "absolute", left: "-6%", top: "50%", transform: "translateY(-50%)", width: "34vw", maxWidth: 420, height: "34vw", maxHeight: 420, borderRadius: "50%", border: `1px solid ${T.gold}14`, pointerEvents: "none" }} />

          <div className="pad" style={{ padding: "120px 44px", maxWidth: 1360, margin: "0 auto", position: "relative", zIndex: 1 }}>
            <In>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                <div style={{ height: 1, width: 28, background: T.gold }} />
                <span style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: T.gold, fontWeight: 500 }}>Recommended Treatment Plans</span>
              </div>
              <h2 className="disp" style={{ fontSize: "clamp(32px,4vw,56px)", fontWeight: 400, lineHeight: 1.1, color: T.ink, marginBottom: 64 }}>
                Protocols built around <em style={{ color: T.gold }}>your goals.</em>
              </h2>
            </In>

            <div className="plan-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
              {TREATMENT_PLANS.map((plan, i) => (
                <In key={plan.condition} d={i * 0.12}>
                  <motion.div whileHover={{ y: -5, boxShadow: `0 20px 50px ${T.gold}20` }} transition={{ duration: 0.3 }}
                    animate={{ background: T.bgCard, borderColor: T.border }}
                    style={{ border: "1px solid", borderRadius: 22, padding: "40px 32px", height: "100%", display: "flex", flexDirection: "column" }}>
                    <div style={{ width: 48, height: 48, borderRadius: 14, background: T.goldPale, display: "grid", placeItems: "center", marginBottom: 20, fontSize: 20, color: T.gold }}>
                      {plan.icon}
                    </div>
                    <div style={{ fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: T.gold, marginBottom: 6 }}>Recommended Sessions</div>
                    <div className="disp" style={{ fontSize: 38, color: T.ink, lineHeight: 1, marginBottom: 4 }}>{plan.sessions}</div>
                    <div style={{ fontSize: 10, letterSpacing: "0.1em", color: T.inkMuted, textTransform: "uppercase", marginBottom: 20 }}>Sessions</div>
                    <div style={{ height: 1, background: T.border, marginBottom: 20 }} />
                    <h3 style={{ fontSize: 15, fontWeight: 600, color: T.ink, marginBottom: 10 }}>{plan.condition}</h3>
                    <p style={{ fontSize: 13, lineHeight: 1.8, color: T.inkMuted, fontWeight: 300, flex: 1 }}>{plan.plan}</p>
                    <motion.a href="#book" whileHover={{ color: T.goldHov }}
                      style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 24, fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: T.gold, transition: "color .2s" }}>
                      Book this plan →
                    </motion.a>
                  </motion.div>
                </In>
              ))}
            </div>

            {/* mesosphere upsell note */}
            <In d={0.2}>
              <motion.div animate={{ background: T.bgCard, borderColor: T.gold }}
                style={{ border: "1px solid", borderRadius: 20, padding: "32px 36px", marginTop: 28, display: "flex", gap: 28, alignItems: "flex-start", flexWrap: "wrap" }}>
                <div style={{ width: 42, height: 42, borderRadius: 12, background: T.gold, display: "grid", placeItems: "center", flexShrink: 0, fontSize: 18 }}>✦</div>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: T.gold, marginBottom: 6 }}>Add-on — Lymphatic Drainage</div>
                  <p style={{ fontSize: 14, lineHeight: 1.8, color: T.inkMuted, fontWeight: 300 }}>
                    A 10–15 minute Mesosphere session can be added after any body-sculpting treatment to accelerate lymphatic drainage. Keep speed between 4–7; rotate spheres toward the heart for optimal drainage.
                  </p>
                </div>
              </motion.div>
            </In>
          </div>
        </motion.div>
      </section>

      {/* ── BOOK / CTA ──────────────────────────────────── */}
      <section id="book">
        <motion.div animate={{ background: T.bgAlt, borderColor: T.border }} style={{ borderTop: "1px solid" }} transition={{ duration: 0.4 }}>
          <div className="pad" style={{ padding: "120px 44px", maxWidth: 1360, margin: "0 auto" }}>
            <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
              <In>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                  <div style={{ height: 1, width: 28, background: T.gold }} />
                  <span style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: T.gold, fontWeight: 500 }}>Book Your Session</span>
                </div>
                <h2 className="disp" style={{ fontSize: "clamp(32px,4.5vw,62px)", fontWeight: 400, lineHeight: 1.08, color: T.ink, marginBottom: 24 }}>
                  Start your <em style={{ color: T.gold }}>transformation</em> today.
                </h2>
                <p style={{ fontSize: 15, lineHeight: 1.9, color: T.inkMuted, fontWeight: 300, maxWidth: 420, marginBottom: 36 }}>
                  Our technicians perform a thorough consultation — visual test, pinch test, and dimple test — before creating a personalized treatment plan. New clients are always welcome.
                </p>
                {[
                  { l: "Phone", v: "(818) 332-2233", h: "tel:8183322233" },
                  { l: "Email", v: "kbgoldcaregs@gmail.com", h: "mailto:kbgoldcaregs@gmail.com" },
                  { l: "Address", v: "800 S Central Ave, Suite 308 · Glendale, CA 91204", h: null },
                  { l: "Hours", v: "Mon–Fri · 9:00 AM – 5:00 PM", h: null },
                ].map(({ l, v, h }) => (
                  <div key={l} style={{ display: "flex", gap: 24, padding: "14px 0", borderBottom: `1px solid ${T.borderSub}`, alignItems: "flex-start" }}>
                    <div style={{ fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: T.gold, minWidth: 52, paddingTop: 3, fontWeight: 600 }}>{l}</div>
                    {h
                      ? <motion.a href={h} whileHover={{ color: T.goldHov }} className="disp"
                          style={{ fontSize: 15, color: T.ink, fontWeight: 300, lineHeight: 1.6, transition: "color .2s" }}>{v}</motion.a>
                      : <div className="disp" style={{ fontSize: 15, color: T.ink, fontWeight: 300, lineHeight: 1.6 }}>{v}</div>
                    }
                  </div>
                ))}
              </In>

              <In d={0.15}>
                <motion.div animate={{ background: T.bgCard, borderColor: T.gold }}
                  style={{ border: "1px solid", borderRadius: 26, padding: "52px 44px", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: 420 }}>
                  <div>
                    <div style={{ width: 48, height: 48, borderRadius: 14, background: T.gold, display: "grid", placeItems: "center", marginBottom: 24, fontSize: 20, color: "#fff" }}>◈</div>
                    <h3 className="disp" style={{ fontSize: 30, fontWeight: 400, color: T.ink, lineHeight: 1.18, marginBottom: 14 }}>
                      Ready to contour with <em style={{ color: T.gold }}>T‑Shape 2?</em>
                    </h3>
                    <p style={{ fontSize: 14, lineHeight: 1.8, color: T.inkMuted, fontWeight: 300 }}>
                      Call or email to schedule your free consultation. We&apos;ll assess your goals and design a customized treatment plan.
                    </p>
                  </div>
                  <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 10 }}>
                    <motion.a href="tel:8183322233" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                      style={{ background: T.gold, color: "#fff", padding: "16px", borderRadius: 50, fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", fontWeight: 700, textAlign: "center" }}>
                      Call (818) 332-2233
                    </motion.a>
                    <motion.a href="mailto:kbgoldcaregs@gmail.com"
                      style={{ border: `1px solid ${T.border}`, color: T.inkMuted, padding: "16px", borderRadius: 50, fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", fontWeight: 500, textAlign: "center", transition: "all .2s" }}
                      onMouseEnter={(e) => { e.currentTarget.style.borderColor = T.gold; e.currentTarget.style.color = T.gold; }}
                      onMouseLeave={(e) => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.inkMuted; }}>
                      Email Us
                    </motion.a>
                    <Link href="/" style={{ textAlign: "center", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: T.inkMuted, marginTop: 8, transition: "color .2s" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = T.gold)}
                      onMouseLeave={(e) => (e.currentTarget.style.color = T.inkMuted)}>
                      ← Back to Gold Care
                    </Link>
                  </div>
                </motion.div>
              </In>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────── */}
      <motion.footer animate={{ background: T.bgAlt, borderColor: T.border }} style={{ borderTop: "1px solid", padding: "26px 44px" }} transition={{ duration: 0.4 }}>
        <div className="footer-row" style={{ maxWidth: 1360, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 14 }}>
          <div className="disp" style={{ fontSize: 14, color: T.gold }}>Gold Care ✦ T‑Shape 2 Contouring</div>
          <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
            {nav.map((n) => (
              <a key={n} href={`#${n.toLowerCase()}`}
                style={{ fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: T.inkMuted, transition: "color .2s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = T.gold)}
                onMouseLeave={(e) => (e.currentTarget.style.color = T.inkMuted)}>{n}</a>
            ))}
          </div>
          <div style={{ fontSize: 10, color: T.inkMuted }}>© 2026 Gold Care Golden State Medical</div>
        </div>
      </motion.footer>
    </motion.div>
  );
}