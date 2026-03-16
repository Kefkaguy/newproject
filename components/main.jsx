"use client";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";

// ─── THEMES ───────────────────────────────────────────────────────────────────
const THEMES = {
  light: {
    bg:        "#F5EDD6",
    bgAlt:     "#EDE3C8",
    bgCard:    "#FAF5E9",
    bgInvert:  "#1C1812",
    surface:   "#FFFCF4",
    border:    "#D9CDB0",
    borderSub: "#E8DFC8",
    ink:       "#1C1812",
    inkMid:    "#4A3F2C",
    inkMuted:  "#8A7A5E",
    gold:      "#A87C20",
    goldHov:   "#C49535",
    goldPale:  "#F0E0B0",
    navBg:     "rgba(245,237,214,0.92)",
    invertInk: "#F5EDD6",
    invertMuted: "#A09070",
  },
  dark: {
    bg:        "#0C0B09",
    bgAlt:     "#0F0D0A",
    bgCard:    "#131109",
    bgInvert:  "#F5EDD6",
    surface:   "#1A1710",
    border:    "#2A2620",
    borderSub: "#1F1C16",
    ink:       "#F0E8D4",
    inkMid:    "#C4B898",
    inkMuted:  "#7A6E55",
    gold:      "#C4982A",
    goldHov:   "#E0B84A",
    goldPale:  "#2A2210",
    navBg:     "rgba(12,11,9,0.92)",
    invertInk: "#1C1812",
    invertMuted: "#6B5C42",
  },
};

// ─── UTIL ─────────────────────────────────────────────────────────────────────
function useInV() { const r = useRef(null); const v = useInView(r, { once: true, margin: "-60px" }); return [r, v]; }

function In({ children, d = 0, y = 28, x = 0 }) {
  const [ref, v] = useInV();
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y, x }}
      animate={v ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.8, delay: d, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  );
}

// ─── DATA ─────────────────────────────────────────────────────────────────────
const SERVICES = [
  { cat: "Diagnostics",     items: ["Blood collection", "Urine specimen collection", "EKG testing", "In-house ultrasound", "Vital scan & screening"] },
  { cat: "Primary Care",    items: ["Annual physicals", "Well-woman exams", "Preventive screenings", "Senior primary care", "Referral to specialists"] },
  { cat: "Chronic Disease", items: ["Diabetes care", "Hypertension mgmt", "Thyroid disorders", "High cholesterol", "Medication management"] },
  { cat: "Wellness",        items: ["Weight management", "Nutrition consultation", "Hormone replacement", "Pain management", "Body contouring"] },
];

const PROVIDERS = [
  { code: "01", init: "BM", name: "Dr. Bernard T.\nMcNamara, MD", role: "Primary Care Physician", bio: "Comprehensive primary care with a focus on continuity, prevention, and long-term wellness." },
  { code: "02", init: "MG", name: "Dr. Marina\nGold, MD",         role: "Internal Medicine",        bio: "Personalized treatment plans, preventive medicine, and compassionate whole-patient care." },
  { code: "03", init: "MK", name: "Mary\nKavukchyan, FNP-C",     role: "Family Nurse Practitioner", bio: "Adult and geriatric care, chronic condition support, and thorough patient education." },
];

const TSHAPE_FEATURES = [
  { icon: "◈", label: "Body Contouring",     desc: "Sculpts & reduces localized fat" },
  { icon: "◎", label: "Cellulite Reduction", desc: "Smoother texture, improved tone" },
  { icon: "◉", label: "Lymphatic Drainage",  desc: "Encourages flow, reduces swelling" },
  { icon: "⬡", label: "Skin Tightening",     desc: "Improved elasticity, non-invasive" },
];

// ─── ICONS ────────────────────────────────────────────────────────────────────
function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
  );
}
function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  );
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function GoldCare() {
  const [theme, setTheme] = useState("light");
  const [navOpen, setNavOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const T = THEMES[theme];

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const titleY  = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const titleOp = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  const nav = ["About", "Services", "Providers", "Patients", "Contact"];
  const toggleTheme = () => setTheme(t => t === "light" ? "dark" : "light");

  return (
<motion.div
      animate={{ background: T.bg, color: T.ink }}
      transition={{ duration: 0.45 }}
      style={{ background: T.bg, color: T.ink, fontFamily: "'DM Sans', sans-serif", overflowX: "hidden", minHeight: "100vh" }}>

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
          .hero-title{font-size:clamp(48px,12vw,88px)!important}
          .pad{padding:80px 24px!important}
          .two-col{grid-template-columns:1fr!important;gap:48px!important}
          .three-col{grid-template-columns:1fr!important}
          .prov-grid{grid-template-columns:1fr 1fr!important}
          .srv-row{flex-direction:column!important}
          .srv-tabs{flex-direction:row!important;overflow-x:auto!important;gap:0!important;border-right:none!important;padding-bottom:2px!important}
          .srv-tab-item{white-space:nowrap!important;padding:12px 18px!important}
          .stat-row{gap:28px!important}
          .footer-row{flex-direction:column!important;gap:16px!important;align-items:flex-start!important}
          .about-grid{grid-template-columns:1fr!important}
          .contact-grid{grid-template-columns:1fr!important}
          .patients-grid{grid-template-columns:1fr!important}
          .hero-cols{grid-template-columns:1fr!important;gap:40px!important}
          .tshape-strip{grid-template-columns:1fr 1fr!important}
        }
        @media(max-width:520px){
          .prov-grid{grid-template-columns:1fr!important}
          .stat-row{flex-direction:column!important;gap:20px!important}
          .hero-btns{flex-direction:column!important}
          .hero-btns a{text-align:center!important}
        }
      `}</style>

      {/* ── NAV ─────────────────────────────────────────── */}
      <motion.nav animate={{ background: T.navBg, borderColor: T.border }} transition={{ duration: 0.4 }}
        style={{ position: "fixed", top: 0, insetInline: 0, zIndex: 100, borderBottom: `1px solid`, backdropFilter: "blur(20px)" }}>
        <div style={{ maxWidth: 1360, margin: "0 auto", padding: "0 40px", height: 66, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: T.gold, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0
          }}>
            <span className="disp" style={{ color: "#fff", fontSize: 22, fontWeight: 500, lineHeight: 1 }}>G</span>
          </div>
          <div style={{ width: 1, height: 32, background: T.border, margin: "0 2px" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <div className="disp" style={{ fontSize: 16, letterSpacing: "0.01em", color: T.ink }}>Gold Care</div>
            <div style={{ fontSize: 10, letterSpacing: "0.18em", color: T.inkMuted, textTransform: "uppercase" }}>Golden State Medical</div>
          </div>
        </div>

          {/* desktop links */}
          <div className="nav-desk" style={{ alignItems: "center", gap: 36 }}>
            {nav.map(n => (
              <a key={n} href={`#${n.toLowerCase()}`}
                style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: T.inkMid, transition: "color .2s" }}
                onMouseEnter={e => e.currentTarget.style.color = T.gold}
                onMouseLeave={e => e.currentTarget.style.color = T.inkMid}>{n}</a>
            ))}
          </div>

          {/* right actions */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <motion.button onClick={toggleTheme} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}
              animate={{ background: T.bgAlt, color: T.inkMid, borderColor: T.border }}
              transition={{ duration: 0.35 }}
              style={{ border: `1px solid`, borderRadius: 40, padding: "8px 14px", cursor: "pointer", display: "flex", alignItems: "center", gap: 7, fontSize: 11 }}>
              <AnimatePresence mode="wait">
                <motion.span key={theme} initial={{ opacity: 0, rotate: -20 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 20 }} transition={{ duration: 0.2 }}>
                  {theme === "light" ? <MoonIcon /> : <SunIcon />}
                </motion.span>
              </AnimatePresence>
              <span style={{ letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500 }}>
                {theme === "light" ? "Dark" : "Light"}
              </span>
            </motion.button>

            <motion.a href="tel:8183322233" whileHover={{ scale: 1.04 }} className="nav-desk"
              animate={{ background: T.gold }} transition={{ duration: 0.35 }}
              style={{ color: "#fff", padding: "9px 22px", borderRadius: 40, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 700, display: "flex" }}>
              (818) 332-2233
            </motion.a>

            <button className="nav-mob" onClick={() => setNavOpen(v => !v)}
              style={{ background: "none", border: `1px solid ${T.border}`, borderRadius: 8, padding: "9px 12px", cursor: "pointer", flexDirection: "column", gap: 5, alignItems: "center" }}>
              <span style={{ display: "block", width: 20, height: 1.5, background: T.ink, borderRadius: 2 }} />
              <span style={{ display: "block", width: 20, height: 1.5, background: T.ink, borderRadius: 2 }} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {navOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              style={{ overflow: "hidden", borderTop: `1px solid ${T.border}`, background: T.bg, padding: "24px 32px", display: "flex", flexDirection: "column", gap: 20 }}>
              {nav.map(n => (
                <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setNavOpen(false)}
                  style={{ fontSize: 13, letterSpacing: "0.13em", textTransform: "uppercase", color: T.inkMid }}>{n}</a>
              ))}
              <a href="tel:8183322233" style={{ color: T.gold, fontWeight: 700 }}>(818) 332-2233</a>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ── HERO ────────────────────────────────────────── */}
<section ref={heroRef} style={{ minHeight: "100svh", position: "relative", display: "flex", alignItems: "center", overflow: "hidden", paddingTop: 66 }}>

  {/* warm ambient blobs */}
  <motion.div animate={{ opacity: theme === "light" ? 1 : 0.3 }} transition={{ duration: 0.5 }}
    style={{ position: "absolute", inset: 0, pointerEvents: "none",
      background: `radial-gradient(ellipse 70% 60% at 65% 40%, ${T.goldPale}, transparent 65%), radial-gradient(ellipse 40% 50% at 5% 85%, ${T.goldPale}88, transparent)` }} />

  {/* big ghost text */}
  <div className="disp" style={{ position: "absolute", right: "-4%", top: "50%", transform: "translateY(-50%)",
    fontSize: "clamp(100px,18vw,240px)", color: T.ink, opacity: 0.03, userSelect: "none", pointerEvents: "none", whiteSpace: "nowrap", letterSpacing: "-0.04em" }}>
    GOLDCARE
  </div>

  {/* decorative lines top-right */}
  <div style={{ position: "absolute", top: 110, right: 44, display: "flex", flexDirection: "column", gap: 6, alignItems: "flex-end" }}>
    {[56, 32, 14].map((w, i) => (
      <motion.div key={i} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
        transition={{ delay: 1.3 + i * 0.1, duration: 0.5, ease: "easeOut" }}
        style={{ height: 1, width: w, background: T.gold, opacity: [1, 0.45, 0.2][i], transformOrigin: "right" }} />
    ))}
  </div>

  {/* location tag */}
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}
    style={{ position: "absolute", bottom: 40, left: 44, display: "flex", alignItems: "center", gap: 12 }}>
    <div style={{ width: 1, height: 32, background: `linear-gradient(to bottom, transparent, ${T.gold}, transparent)` }} />
    <span style={{ fontSize: 9, letterSpacing: "0.26em", textTransform: "uppercase", color: T.inkMuted }}>Glendale, CA · Adults & Seniors</span>
  </motion.div>

  <motion.div style={{ y: titleY, opacity: titleOp, position: "relative", zIndex: 2, maxWidth: 1360, width: "100%", padding: "80px 44px 60px", margin: "0 auto" }}>

    {/* ── TWO-COLUMN HERO LAYOUT ──────────────────── */}
    <div className="hero-cols" style={{ display: "grid", gridTemplateColumns: "1fr 400px", gap: "60px 0", alignItems: "center" }}>

      {/* LEFT — headline + copy + buttons */}
      <div style={{ paddingRight: 64 }}>
        <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.6 }}
          style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 32 }}>
          <div style={{ height: 1, width: 28, background: T.gold }} />
          <span style={{ fontSize: 9, letterSpacing: "0.28em", textTransform: "uppercase", color: T.gold, fontWeight: 600 }}>Comprehensive Primary Care</span>
        </motion.div>

        {["Exceptional", "Care,", "Every Visit."].map((line, i) => (
          <div key={line} style={{ overflow: "hidden" }}>
            <motion.div className="disp hero-title"
              initial={{ y: "105%" }} animate={{ y: 0 }}
              transition={{ delay: 0.5 + i * 0.12, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontSize: "clamp(52px,7.5vw,114px)", lineHeight: i === 2 ? 1.1 : 1.0,
                letterSpacing: "-0.03em",
                color: i === 1 ? T.gold : T.ink,
                fontStyle: i === 1 ? "italic" : "normal",
                marginBottom: i === 2 ? 0 : 2,
              }}>
              {line}
            </motion.div>
          </div>
        ))}

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.7 }}
          style={{ marginTop: 40 }}>
          <p style={{ fontSize: 14, lineHeight: 1.9, color: T.inkMuted, maxWidth: 420, fontWeight: 300, marginBottom: 36, letterSpacing: "0.01em" }}>
            Gold Care Golden State Medical provides primary care rooted in prevention, personalized wellness, and long-term patient relationships.
          </p>
          <div className="hero-btns" style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
            <motion.a href="#contact" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              style={{ background: T.ink, color: T.bgCard, padding: "15px 38px", borderRadius: 50, fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, textDecoration: "none" }}>
              Book Visit
            </motion.a>
            <motion.a href="#services" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              style={{ border: `1px solid ${T.border}`, color: T.inkMid, padding: "15px 38px", borderRadius: 50, fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 500, transition: "border-color .2s, color .2s", textDecoration: "none" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = T.gold; e.currentTarget.style.color = T.gold; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.inkMid; }}>
              Our Services ↓
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* vertical divider */}
      <motion.div initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 1.0, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ position: "absolute", left: "calc((100% - 400px) / 1 - 0px)", height: "55%", width: 1,
          background: `linear-gradient(to bottom, transparent, ${T.border} 20%, ${T.border} 80%, transparent)`,
          transformOrigin: "top", alignSelf: "center", display: "none" }} />

      {/* RIGHT — T-Shape panel */}
      <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        style={{ paddingLeft: 0 }}>

        {/* panel header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <motion.div animate={{ background: T.goldPale, borderColor: T.gold }}
            style={{ border: "1px solid", borderRadius: 50, padding: "5px 13px", display: "flex", alignItems: "center", gap: 7 }}>
            <span style={{ width: 4, height: 4, borderRadius: "50%", background: T.gold, display: "inline-block" }} />
            <span style={{ fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: T.gold, fontWeight: 600 }}>T‑Shape 2</span>
          </motion.div>
          <motion.a href="/t-shape"
            style={{ fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: T.gold, fontWeight: 600, textDecoration: "none", opacity: 0.8, transition: "opacity .2s" }}
            onMouseEnter={e => e.currentTarget.style.opacity = "1"}
            onMouseLeave={e => e.currentTarget.style.opacity = "0.8"}>
            Full Details →
          </motion.a>
        </div>

        {/* card */}
        <motion.div animate={{ borderColor: T.border, background: T.bgCard }}
          style={{
            border: "1px solid", borderRadius: 24, overflow: "hidden",
            boxShadow: `0 1px 2px rgba(0,0,0,0.04), 0 8px 32px rgba(0,0,0,0.06)`,
          }}>

          {/* top banner */}
          <motion.a href="/t-shape" animate={{ background: T.goldPale }}
            onMouseEnter={e => { e.currentTarget.style.background = T.gold; e.currentTarget.querySelector(".ts-headline").style.color = "#fff"; e.currentTarget.querySelector(".ts-sub").style.color = "rgba(255,255,255,0.65)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = T.goldPale; e.currentTarget.querySelector(".ts-headline").style.color = T.ink; e.currentTarget.querySelector(".ts-sub").style.color = T.inkMuted; }}
            style={{ display: "block", padding: "24px 26px 22px", borderBottom: `1px solid ${T.border}`, textDecoration: "none", transition: "background .2s" }}>
            <div className="ts-headline disp" style={{ fontSize: 19, fontWeight: 400, color: T.ink, lineHeight: 1.25, marginBottom: 6, letterSpacing: "-0.01em", transition: "color .2s" }}>
              Body Contouring &amp; <em style={{ color: T.gold }}>Lymphatic Therapy</em>
            </div>
            <div className="ts-sub" style={{ fontSize: 10, color: T.inkMuted, letterSpacing: "0.1em", textTransform: "uppercase", transition: "color .2s" }}>
              FDA Approved · Non-Invasive · No Surgery
            </div>
          </motion.a>

          {/* feature rows */}
          {TSHAPE_FEATURES.map((f, i) => (
            <motion.a key={f.label} href="/t-shape"
              whileHover={{ background: T.goldPale }}
              animate={{ background: "transparent" }}
              transition={{ duration: 0.15 }}
              style={{
                display: "flex", alignItems: "center", gap: 14, padding: "15px 22px",
                borderBottom: i < TSHAPE_FEATURES.length - 1 ? `1px solid ${T.borderSub}` : "none",
                textDecoration: "none",
              }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: T.goldPale, display: "grid", placeItems: "center", flexShrink: 0, fontSize: 14, color: T.gold }}>
                {f.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: T.ink, lineHeight: 1.35 }}>{f.label}</div>
                <div style={{ fontSize: 11, color: T.inkMuted, marginTop: 2, lineHeight: 1.4 }}>{f.desc}</div>
              </div>
              <div style={{ fontSize: 16, color: T.gold, opacity: 0.35, fontWeight: 300 }}>›</div>
            </motion.a>
          ))}
        </motion.div>

        {/* micro caption */}
        <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ height: 1, flex: 1, background: T.borderSub }} />
          <span style={{ fontSize: 8.5, letterSpacing: "0.2em", textTransform: "uppercase", color: T.inkMuted, whiteSpace: "nowrap", opacity: 0.7 }}>Advanced · Non-Invasive</span>
          <div style={{ height: 1, flex: 1, background: T.borderSub }} />
        </div>

      </motion.div>
      {/* ── END RIGHT PANEL ─────────────────────────── */}

    </div>
    {/* ── END TWO-COLUMN ──────────────────────────── */}

  </motion.div>
</section>

      {/* ── ABOUT ───────────────────────────────────────── */}
      <section id="about">
        <motion.div animate={{ background: T.bgAlt }} transition={{ duration: 0.4 }}
          style={{ borderTop: `1px solid ${T.border}`, borderBottom: `1px solid ${T.border}` }}>
          <div className="pad" style={{ padding: "120px 44px", maxWidth: 1360, margin: "0 auto" }}>
            <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 0 }}>
              <In x={-16} y={0} d={0.05}>
                <div style={{ paddingTop: 6, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8 }}>
                  <div style={{ width: 1, height: 44, background: T.gold }} />
                  <div style={{ fontSize: 9, letterSpacing: "0.24em", textTransform: "uppercase", color: T.gold, writingMode: "vertical-rl", transform: "rotate(180deg)" }}>About the Practice</div>
                </div>
              </In>
              <div>
                <In>
                  <h2 className="disp" style={{ fontSize: "clamp(36px,4.2vw,62px)", fontWeight: 400, lineHeight: 1.12, color: T.ink, maxWidth: 660 }}>
                    A clinic built around the whole <em style={{ color: T.gold }}>person,</em> not just the diagnosis.
                  </h2>
                </In>
                <In d={0.12}>
                  <p style={{ marginTop: 28, fontSize: 16, lineHeight: 1.95, color: T.inkMuted, maxWidth: 580, fontWeight: 300 }}>
                    At Gold Care Golden State Medical, our mission is to provide accessible, compassionate, and comprehensive primary care that supports long-term health. We focus on preventive medicine, thoughtful follow-up, and individualized plans — not templates.
                  </p>
                </In>
                <div style={{ marginTop: 56 }}>
                  {[
                    ["01","Personalized Care","Time to understand your history, concerns, and long-term goals — every appointment."],
                    ["02","Preventive Focus","Early detection and proactive follow-up to support better outcomes before problems arise."],
                    ["03","Senior Care","Medicare wellness, medication review, and attentive geriatric support."],
                    ["04","Chronic Disease","Ongoing management for diabetes, hypertension, thyroid conditions, and more."],
                  ].map(([n, title, text], i) => (
                    <In key={n} d={i * 0.08}>
                      <motion.div whileHover={{ x: 6 }} transition={{ duration: 0.2 }}
                        style={{ display: "flex", gap: 36, padding: "24px 0", borderTop: `1px solid ${T.borderSub}`, alignItems: "flex-start" }}>
                        <span className="disp" style={{ fontSize: 13, color: T.gold, minWidth: 24, paddingTop: 2 }}>{n}</span>
                        <div>
                          <div style={{ fontSize: 15, fontWeight: 600, color: T.ink, marginBottom: 5 }}>{title}</div>
                          <div style={{ fontSize: 13, color: T.inkMuted, lineHeight: 1.75 }}>{text}</div>
                        </div>
                      </motion.div>
                    </In>
                  ))}
                  <div style={{ borderTop: `1px solid ${T.borderSub}` }} />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── SERVICES ────────────────────────────────────── */}
      <section id="services">
        <motion.div animate={{ background: T.surface }} transition={{ duration: 0.4 }}>
          <div className="pad" style={{ padding: "120px 44px", maxWidth: 1360, margin: "0 auto" }}>
            <In>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                <div style={{ height: 1, width: 28, background: T.gold }} />
                <span style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: T.gold, fontWeight: 500 }}>Services</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 24, alignItems: "flex-end", marginBottom: 60 }}>
                <h2 className="disp" style={{ fontSize: "clamp(34px,4vw,58px)", fontWeight: 400, lineHeight: 1.12, color: T.ink, maxWidth: 560 }}>
                  Prevention, wellness &amp; <em style={{ color: T.gold }}>everyday medical support.</em>
                </h2>
                <p style={{ fontSize: 14, lineHeight: 1.8, color: T.inkMuted, maxWidth: 280, fontWeight: 300 }}>
                  From routine checkups to chronic condition management — everything under one roof.
                </p>
              </div>
            </In>

            <motion.div animate={{ borderColor: T.border }} transition={{ duration: 0.4 }}
              className="srv-row" style={{ display: "flex", border: `1px solid`, borderRadius: 20, overflow: "hidden" }}>
              <div className="srv-tabs" style={{ display: "flex", flexDirection: "column", flexShrink: 0, minWidth: 176 }}>
                {SERVICES.map((s, i) => (
                  <motion.button key={s.cat} onClick={() => setActiveService(i)}
                    animate={{
                      background: activeService === i ? T.goldPale : "transparent",
                      borderLeftColor: activeService === i ? T.gold : "transparent",
                    }}
                    transition={{ duration: 0.25 }}
                    className="srv-tab-item"
                    style={{ borderRight: `1px solid ${T.border}`, borderLeft: `2px solid transparent`, borderBottom: `1px solid ${T.borderSub}`, padding: "20px 22px", textAlign: "left", cursor: "pointer", transition: "all .2s" }}>
                    <div style={{ fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: activeService === i ? T.gold : T.inkMuted, marginBottom: 4 }}>0{i+1}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: activeService === i ? T.ink : T.inkMuted }}>{s.cat}</div>
                  </motion.button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div key={activeService}
                  initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.3 }}
                  style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(190px,1fr))" }}>
                  {SERVICES[activeService].items.map((item, i) => (
                    <motion.div key={item} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                      style={{ padding: "20px 20px", borderBottom: `1px solid ${T.borderSub}`, borderRight: `1px solid ${T.borderSub}`, display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ width: 5, height: 5, borderRadius: "50%", background: T.gold, flexShrink: 0 }} />
                      <span style={{ fontSize: 13, color: T.ink, lineHeight: 1.4 }}>{item}</span>
                    </motion.div>
                  ))}
                  <div style={{ padding: "20px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <a href="#contact" style={{ fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: T.gold, display: "flex", alignItems: "center", gap: 6 }}>
                      Book now →
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ── PROVIDERS ───────────────────────────────────── */}
      <section id="providers">
        <motion.div animate={{ background: T.bgAlt, borderColor: T.border }}
          style={{ borderTop: `1px solid`, borderBottom: `1px solid` }} transition={{ duration: 0.4 }}>
          <div className="pad" style={{ padding: "120px 44px", maxWidth: 1360, margin: "0 auto" }}>
            <In>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                <div style={{ height: 1, width: 28, background: T.gold }} />
                <span style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: T.gold, fontWeight: 500 }}>Our Providers</span>
              </div>
              <h2 className="disp" style={{ fontSize: "clamp(34px,4vw,58px)", fontWeight: 400, lineHeight: 1.1, color: T.ink, marginBottom: 64 }}>
                The people behind <em style={{ color: T.gold }}>your care.</em>
              </h2>
            </In>

            <div className="prov-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
              {PROVIDERS.map((p, i) => (
                <In key={p.code} d={i * 0.12}>
                  <motion.div whileHover={{ y: -5, boxShadow: `0 20px 50px ${T.gold}20` }} transition={{ duration: 0.3 }}
                    animate={{ background: T.bgCard, borderColor: T.border }} style={{ border: `1px solid`, borderRadius: 22, padding: "40px 32px", position: "relative", overflow: "hidden", height: "100%", display: "flex", flexDirection: "column" }}>
                    <div className="disp" style={{ position: "absolute", right: -8, top: -12, fontSize: 88, color: T.ink, opacity: 0.04, userSelect: "none" }}>{p.code}</div>
                    <div style={{ width: 52, height: 52, borderRadius: 14, background: `linear-gradient(135deg, ${T.gold}, ${T.goldHov})`, display: "grid", placeItems: "center", fontWeight: 700, fontSize: 16, color: "#fff", marginBottom: 22 }}>
                      {p.init}
                    </div>
                    <div style={{ fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: T.gold, marginBottom: 6 }}>{p.role}</div>
                    <h3 className="disp" style={{ fontSize: 20, fontWeight: 400, color: T.ink, lineHeight: 1.25, whiteSpace: "pre-line", marginBottom: 14 }}>{p.name}</h3>
                    <div style={{ height: 1, background: T.border, marginBottom: 14 }} />
                    <p style={{ fontSize: 13, lineHeight: 1.8, color: T.inkMuted, fontWeight: 300, flex: 1 }}>{p.bio}</p>
                  </motion.div>
                </In>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── PATIENTS ────────────────────────────────────── */}
      <section id="patients">
        <motion.div animate={{ background: T.bgAlt, borderColor: T.border }}
          style={{ borderTop: `1px solid`, borderBottom: `1px solid` }} transition={{ duration: 0.4 }}>
          <div className="pad" style={{ padding: "120px 44px", maxWidth: 1360, margin: "0 auto" }}>
            <In>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                <div style={{ height: 1, width: 28, background: T.gold }} />
                <span style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: T.gold, fontWeight: 500 }}>New Patients</span>
              </div>
              <h2 className="disp" style={{ fontSize: "clamp(34px,4vw,58px)", fontWeight: 400, lineHeight: 1.1, color: T.ink, marginBottom: 60 }}>
                Getting started is <em style={{ color: T.gold }}>easy.</em>
              </h2>
            </In>
            <div className="patients-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
              <In d={0.1}>
                <motion.div animate={{ background: T.bgCard, borderColor: T.border }}
                  style={{ border: `1px solid`, borderRadius: 24, overflow: "hidden" }}>
                  <div style={{ padding: "28px 36px", borderBottom: `1px solid ${T.border}` }}>
                    <h3 className="disp" style={{ fontSize: 22, fontWeight: 400, color: T.ink }}>What to bring</h3>
                  </div>
                  {["Photo ID","Insurance card","Current medication list","Referral or prior records if applicable"].map((item, i) => (
                    <motion.div key={item} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 + i * 0.1 }}
                      style={{ display: "flex", gap: 18, alignItems: "center", padding: "18px 36px", borderBottom: i < 3 ? `1px solid ${T.borderSub}` : "none" }}>
                      <div style={{ width: 26, height: 26, borderRadius: 50, background: T.gold, display: "grid", placeItems: "center", flexShrink: 0 }}>
                        <span style={{ fontSize: 10, fontWeight: 700, color: "#fff" }}>{i+1}</span>
                      </div>
                      <span style={{ fontSize: 14, color: T.ink }}>{item}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </In>

              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <In d={0.15}>
                  <motion.div animate={{ background: T.bgCard, borderColor: T.border }}
                    style={{ border: `1px solid`, borderRadius: 22, padding: "32px 32px", flex: 1 }}>
                    <div style={{ fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: T.gold, marginBottom: 10 }}>Insurance</div>
                    <h3 className="disp" style={{ fontSize: 20, fontWeight: 400, color: T.ink, marginBottom: 12 }}>Plans we accept</h3>
                    <p style={{ fontSize: 13, lineHeight: 1.8, color: T.inkMuted, fontWeight: 300 }}>Medicare, Medicare Advantage, PPO plans, and select HMO plans. Call to verify your specific plan.</p>
                  </motion.div>
                </In>
                <In d={0.22}>
                  <motion.div animate={{ background: T.bgCard, borderColor: T.border }}
                    style={{ border: `1px solid`, borderRadius: 22, padding: "32px 32px" }}>
                    <div style={{ fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: T.gold, marginBottom: 10 }}>Hours</div>
                    <h3 className="disp" style={{ fontSize: 20, fontWeight: 400, color: T.ink, marginBottom: 8 }}>Office Hours</h3>
                    <p style={{ fontSize: 15, color: T.inkMid, lineHeight: 1.7 }}>Monday – Friday<br />
                      <strong className="disp" style={{ fontSize: 22, color: T.ink, fontWeight: 400 }}>9:00 AM – 5:00 PM</strong>
                    </p>
                  </motion.div>
                </In>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── CONTACT ─────────────────────────────────────── */}
      <section id="contact">
        <motion.div animate={{ background: T.surface }} transition={{ duration: 0.4 }} style={{ position: "relative", overflow: "hidden" }}>
          <div className="disp" style={{ position: "absolute", bottom: -10, right: -30, fontSize: "clamp(70px,12vw,160px)", color: T.ink, opacity: 0.03, userSelect: "none", pointerEvents: "none", whiteSpace: "nowrap" }}>CONTACT</div>

          <div className="pad" style={{ padding: "120px 44px", maxWidth: 1360, margin: "0 auto", position: "relative", zIndex: 1 }}>
            <In>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                <div style={{ height: 1, width: 28, background: T.gold }} />
                <span style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: T.gold, fontWeight: 500 }}>Contact</span>
              </div>
              <h2 className="disp" style={{ fontSize: "clamp(36px,4.5vw,68px)", fontWeight: 400, lineHeight: 1.08, color: T.ink, marginBottom: 72 }}>
                Come see us in <em style={{ color: T.gold }}>Glendale.</em>
              </h2>
            </In>

            <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36 }}>
              <In d={0.1}>
                <div>
                  {[
                    { l: "Phone",   v: "(818) 332-2233",                    h: "tel:8183322233" },
                    { l: "Fax",     v: "(818) 484-5422",                    h: null },
                    { l: "Email",   v: "kbgoldcaregs@gmail.com",            h: "mailto:kbgoldcaregs@gmail.com" },
                    { l: "Address", v: "800 S Central Ave, Suite 308\nGlendale, CA 91204", h: null },
                    { l: "Hours",   v: "Monday – Friday, 9:00 AM – 5:00 PM", h: null },
                  ].map(({ l, v, h }) => (
                    <div key={l} style={{ display: "flex", gap: 28, padding: "20px 0", borderBottom: `1px solid ${T.borderSub}`, alignItems: "flex-start" }}>
                      <div style={{ fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: T.gold, minWidth: 56, paddingTop: 3, fontWeight: 600 }}>{l}</div>
                      {h
                        ? <motion.a href={h} whileHover={{ color: T.goldHov }}
                            style={{ fontSize: 16, color: T.ink, fontWeight: 300, lineHeight: 1.6, whiteSpace: "pre-line", transition: "color .2s" }} className="disp">{v}</motion.a>
                        : <div className="disp" style={{ fontSize: 16, color: T.ink, fontWeight: 300, lineHeight: 1.6, whiteSpace: "pre-line" }}>{v}</div>
                      }
                    </div>
                  ))}
                </div>
              </In>

              <In d={0.2}>
                <motion.div animate={{ background: T.bgCard, borderColor: T.gold }}
                  style={{ border: `1px solid`, borderRadius: 26, padding: "48px 44px", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: 380 }}>
                  <div>
                    <div style={{ width: 42, height: 42, borderRadius: 12, background: T.gold, display: "grid", placeItems: "center", marginBottom: 22, fontSize: 17 }}>✦</div>
                    <h3 className="disp" style={{ fontSize: 28, fontWeight: 400, color: T.ink, lineHeight: 1.2, marginBottom: 14 }}>
                      Ready to book an <em style={{ color: T.gold }}>appointment?</em>
                    </h3>
                    <p style={{ fontSize: 14, lineHeight: 1.8, color: T.inkMuted, fontWeight: 300 }}>
                      Call our office or send us an email. New patients are always welcome.
                    </p>
                  </div>
                  <div style={{ marginTop: 36, display: "flex", flexDirection: "column", gap: 10 }}>
                    <motion.a href="tel:8183322233" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                      style={{ background: T.gold, color: "#fff", padding: "15px", borderRadius: 50, fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", fontWeight: 700, textAlign: "center" }}>
                      Call (818) 332-2233
                    </motion.a>
                    <motion.a href="mailto:kbgoldcaregs@gmail.com"
                      style={{ border: `1px solid ${T.border}`, color: T.inkMuted, padding: "15px", borderRadius: 50, fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", fontWeight: 500, textAlign: "center", transition: "all .2s" }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = T.gold; e.currentTarget.style.color = T.gold; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.inkMuted; }}>
                      Email Us
                    </motion.a>
                  </div>
                </motion.div>
              </In>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────── */}
      <motion.footer animate={{ background: T.bgAlt, borderColor: T.border }}
        style={{ borderTop: `1px solid`, padding: "26px 44px" }} transition={{ duration: 0.4 }}>
        <div className="footer-row" style={{ maxWidth: 1360, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 14 }}>
          <div className="disp" style={{ fontSize: 14, color: T.gold }}>Gold Care ✦ Golden State Medical</div>
          <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
            {nav.map(n => (
              <a key={n} href={`#${n.toLowerCase()}`}
                style={{ fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: T.inkMuted, transition: "color .2s" }}
                onMouseEnter={e => e.currentTarget.style.color = T.gold}
                onMouseLeave={e => e.currentTarget.style.color = T.inkMuted}>{n}</a>
            ))}
          </div>
          <div style={{ fontSize: 10, color: T.inkMuted }}>© 2026 Gold Care Golden State Medical</div>
        </div>
      </motion.footer>
    </motion.div>
  );
}