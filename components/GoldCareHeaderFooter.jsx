"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { IoSunny } from "react-icons/io5";
import { FaMoon } from "react-icons/fa";

// ─── THEMES ───────────────────────────────────────────────────────────────────
export const THEMES = {
  light: {
    bg:          "#F5EDD6",
    bgAlt:       "#EDE3C8",
    bgCard:      "#FAF5E9",
    bgInvert:    "#1C1812",
    surface:     "#FFFCF4",
    border:      "#D9CDB0",
    borderSub:   "#E8DFC8",
    ink:         "#1C1812",
    inkMid:      "#4A3F2C",
    inkMuted:    "#5A4E3A",
    gold:        "#A87C20",
    goldHov:     "#C49535",
    goldPale:    "#F0E0B0",
    navBg:       "rgba(245,237,214,0.92)",
    invertInk:   "#F5EDD6",
    invertMuted: "#A09070",
  },
  dark: {
    bg:          "#0C0B09",
    bgAlt:       "#0F0D0A",
    bgCard:      "#131109",
    bgInvert:    "#F5EDD6",
    surface:     "#1A1710",
    border:      "#2A2620",
    borderSub:   "#1F1C16",
    ink:         "#F0E8D4",
    inkMid:      "#C4B898",
    inkMuted:    "#A89C7A",
    gold:        "#C4982A",
    goldHov:     "#E0B84A",
    goldPale:    "#2A2210",
    navBg:       "rgba(12,11,9,0.92)",
    invertInk:   "#1C1812",
    invertMuted: "#6B5C42",
  },
};

export function useTheme() {
  const [state, setState] = useState({ theme: "light", mounted: false });

  useEffect(() => {
    const saved = localStorage.getItem("gc-theme");
    const theme = saved === "dark" || saved === "light" ? saved : "light";
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState({ theme, mounted: true }); // ← one call, linter is happy
  }, []);

  const setTheme = (value) => {
    const next = typeof value === "function" ? value(state.theme) : value;
    setState(s => ({ ...s, theme: next }));
    localStorage.setItem("gc-theme", next);
  };

  return [state.theme, setTheme, state.mounted];
}

// ─── ICONS ────────────────────────────────────────────────────────────────────
export function SunIcon() {
  return (
  <IoSunny />
  );
}

export function MoonIcon() {
  return (
    <FaMoon />
  );
}

// ─── NAV ──────────────────────────────────────────────────────────────────────
export function GoldCareNav({ theme, onToggleTheme, navLinks, logoSubtitle, backLink }) {
  const [navOpen, setNavOpen] = useState(false);
  const T = THEMES[theme];
  const closeNav = () => setTimeout(() => setNavOpen(false), 100);

  return (
    <motion.nav
      animate={{ background: T.navBg, borderColor: T.border }}
      transition={{ duration: 0.4 }}
      style={{ position: "fixed", top: 0, insetInline: 0, zIndex: 100, borderBottom: "1px solid", backdropFilter: "blur(20px)" }}
    >
      <div style={{ maxWidth: 1360, margin: "0 auto", padding: "0 40px", height: 66, display: "flex", alignItems: "center", justifyContent: "space-between" }}>

        {/* ── Logo ── */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 14, textDecoration: "none" }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: T.gold, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span className="disp" style={{ color: "#fff", fontSize: 22, fontWeight: 500, lineHeight: 1 }}>G</span>
          </div>
          <div style={{ width: 1, height: 32, background: T.border, margin: "0 2px" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <div className="disp" style={{ fontSize: 16, letterSpacing: "0.01em", color: T.ink }}>Gold Care</div>
            <div style={{ fontSize: 10, letterSpacing: "0.18em", color: T.inkMuted, textTransform: "uppercase" }}>{logoSubtitle}</div>
          </div>
        </Link>

        {/* ── Desktop links ── */}
        <div className="nav-desk" style={{ alignItems: "center", gap: 36 }}>
          {navLinks.map(n => (
            <a key={n} href={`#${n.toLowerCase()}`}
              style={{ fontSize: 13, letterSpacing: "0.14em", fontWeight: "500", textTransform: "uppercase", color: T.inkMid, transition: "color .2s" }}
              onMouseEnter={e => e.currentTarget.style.color = T.gold}
              onMouseLeave={e => e.currentTarget.style.color = T.inkMid}
            >{n}</a>
          ))}
        </div>

        {/* ── Right actions ── */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>

          {/* Theme toggle */}
          <motion.button
            onClick={onToggleTheme}
            whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}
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

          {/* Optional back link (T-Shape page) */}
          {backLink && (
            <motion.a
              href={backLink.href}
              whileHover={{ scale: 1.04 }}
              className="nav-desk"
              animate={{ borderColor: T.border, color: T.inkMid }}
              transition={{ duration: 0.35 }}
              style={{ border: "1px solid", padding: "9px 18px", borderRadius: 40, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 500, display: "flex", alignItems: "center", gap: 6, transition: "border-color .2s, color .2s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = T.gold; e.currentTarget.style.color = T.gold; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.inkMid; }}
            >
              {backLink.label}
            </motion.a>
          )}

          {/* Phone CTA */}
          <motion.a
            href="tel:8183322233"
            whileHover={{ scale: 1.04 }}
            className="nav-desk"
            animate={{ background: T.gold }}
            transition={{ duration: 0.35 }}
            style={{ color: "#fff", padding: "9px 22px", borderRadius: 40, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 700, display: "flex" }}
          >
            (818) 332-2233
          </motion.a>

        {/* Hamburger */}
        <button
          className="nav-mob"
          onClick={() => setNavOpen(v => !v)}
          style={{
            background: "none",
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            padding: "9px 12px",
            cursor: "pointer",
            flexDirection: "column",
            gap: 5,
            alignItems: "center"
          }}
        >
          <span style={{ display: "block", width: 20, height: 1.5, background: T.ink, borderRadius: 2 }} />
          <span style={{ display: "block", width: 20, height: 1.5, background: T.ink, borderRadius: 2 }} />
        </button>
        </div>
      </div>

      <AnimatePresence>
        {navOpen && (
          <motion.div
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            exit={{ scaleY: 0, opacity: 0 }}
            style={{
              transformOrigin: "top",
              overflow: "hidden",
              borderTop: `1px solid ${T.border}`,
              background: T.bg,
              padding: "24px 32px",
              display: "flex",
              flexDirection: "column",
              gap: 20
            }}
          >
            {navLinks.map(n => (
              <a key={n} href={`#${n.toLowerCase()}`} onClick={closeNav}
                style={{ fontSize: 13, letterSpacing: "0.13em", textTransform: "uppercase", color: T.inkMid }}
              >{n}</a>
            ))}
            <a href="tel:8183322233" onClick={closeNav}
              style={{ color: T.gold, fontWeight: 700 }}>(818) 332-2233</a>
            {backLink && (
              <Link href={backLink.href} onClick={closeNav}
                style={{ fontSize: 13, letterSpacing: "0.13em", textTransform: "uppercase", color: T.inkMuted }}>
                {backLink.label}
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
export function GoldCareFooter({ theme, navLinks, tagline }) {
  const T = THEMES[theme];

  return (
    <motion.footer
      animate={{ background: T.bgAlt, borderColor: T.border }}
      style={{ borderTop: "1px solid", padding: "26px 44px" }}
      transition={{ duration: 0.4 }}
    >
      <div
        className="footer-row"
        style={{ maxWidth: 1360, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 14 }}
      >
        <div className="disp" style={{ fontSize: 14, color: T.gold }}>{tagline}</div>

        <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
          {navLinks.map(n => (
            <a key={n} href={`#${n.toLowerCase()}`}
              style={{ fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: T.inkMuted, transition: "color .2s" }}
              onMouseEnter={e => e.currentTarget.style.color = T.gold}
              onMouseLeave={e => e.currentTarget.style.color = T.inkMuted}
            >{n}</a>
          ))}
        </div>

        <div style={{ fontSize: 10, color: T.inkMuted }}>© 2026 Gold Care Golden State Medical</div>
      </div>
    </motion.footer>
  );
}