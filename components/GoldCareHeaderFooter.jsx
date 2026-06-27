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
    bgAlt:       "#E7D8B7",
    bgCard:      "#F1E2C0",
    bgInvert:    "#1C1812",
    surface:     "#F6EACD",
    border:      "#CEBD98",
    borderSub:   "#DDCFB0",
    ink:         "#090603",
    inkMid:      "#120D08",
    inkMuted:    "#1E1710",
    gold:        "#A87C20",
    goldHov:     "#C49535",
    goldPale:    "#F0E0B0",
    navBg:       "rgba(232,216,183,0.98)",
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
    navBg:       "rgba(12,11,9,0.98)",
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

function getNavItem(item) {
  if (typeof item === "string") {
    return {
      label: item,
      href: `#${item.toLowerCase()}`,
    };
  }

  return {
    label: item.label,
    href: item.href ?? `#${item.label.toLowerCase()}`,
  };
}

// ─── NAV ──────────────────────────────────────────────────────────────────────
export function GoldCareNav({
  theme,
  onToggleTheme,
  navLinks,
  logoTitle = "Gold Care",
  logoSubtitle,
  logoLetter = "G",
  hideLogoBadge = false,
  backLink,
  brandTickerText,
  hideThemeButton = false,
  hidePhoneButton = false,
  hideLogo = false,
}) {
  const [navOpen, setNavOpen] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(1280);
  const T = THEMES[theme];
  const closeNav = () => setTimeout(() => setNavOpen(false), 100);

  useEffect(() => {
    const syncViewportWidth = () => {
      const nextWidth = window.innerWidth;
      setViewportWidth(nextWidth);
      if (nextWidth > 1180) {
        setNavOpen(false);
      }
    };
    syncViewportWidth();
    window.addEventListener("resize", syncViewportWidth);
    return () => window.removeEventListener("resize", syncViewportWidth);
  }, []);

  const isTabletNav = viewportWidth <= 1180;
  const isMobileNav = viewportWidth <= 760;
  const isCompactNav = viewportWidth <= 560;
  const navHeight = isMobileNav ? 58 : 66;
  const navPaddingX = isCompactNav ? 14 : isMobileNav ? 18 : isTabletNav ? 24 : 40;
  const navGap = isCompactNav ? 8 : 10;
  const showDesktopLinks = !isTabletNav && !brandTickerText;
  const showHamburger = isTabletNav;
  const showBackButton = !!backLink && !isMobileNav;
  const showPhoneButton = !isTabletNav && !hidePhoneButton;
  const showThemeLabel = !isCompactNav;
  const showLogoSubtitle = !isCompactNav;
  const showThemeButton = !hideThemeButton;
  const showLogo = !hideLogo || isTabletNav;
  const useFullHeaderTicker = !!brandTickerText && hideLogo && hidePhoneButton && hideThemeButton;

  return (
    <motion.nav
      animate={{ background: T.navBg, borderColor: T.border }}
      transition={{ duration: 0.4 }}
      style={{ position: "fixed", top: 0, insetInline: 0, zIndex: 100, borderBottom: "1px solid", backdropFilter: "blur(20px)" }}
    >
      <div style={{ maxWidth: useFullHeaderTicker ? "none" : 1360, width: "100%", margin: "0 auto", padding: `0 ${navPaddingX}px`, height: navHeight, display: "flex", alignItems: "center", justifyContent: useFullHeaderTicker ? "center" : "space-between", gap: navGap }}>

        {/* ── Logo ── */}
        {showLogo && !useFullHeaderTicker && (
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: isCompactNav ? 10 : 14, textDecoration: "none", minWidth: 0, flexShrink: 1 }}>
          {!hideLogoBadge && (
            <>
              <div style={{ width: isCompactNav ? 38 : 44, height: isCompactNav ? 38 : 44, borderRadius: isCompactNav ? 10 : 12, background: T.gold, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span className="disp" style={{ color: "#fff", fontSize: isCompactNav ? 19 : 22, fontWeight: 500, lineHeight: 1 }}>{logoLetter}</span>
              </div>
              <div style={{ width: 1, height: isCompactNav ? 26 : 32, background: T.border, margin: "0 2px", flexShrink: 0 }} />
            </>
          )}
          <div style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0, overflow: "hidden" }}>
            <div className="disp" style={{ fontSize: isCompactNav ? 15 : 16, letterSpacing: "0.01em", color: T.ink, whiteSpace: "nowrap", fontWeight: 700 }}>{logoTitle}</div>
            {showLogoSubtitle && (
              <div style={{ fontSize: 10, letterSpacing: "0.18em", color: T.inkMuted, textTransform: "uppercase", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontWeight: 700 }}>{logoSubtitle}</div>
            )}
          </div>
        </Link>
        )}

        {brandTickerText ? (
          <div style={{ flex: useFullHeaderTicker ? "0 1 100%" : "1 1 auto", width: useFullHeaderTicker ? "100%" : "auto", minWidth: 0, overflow: "hidden", display: "block", marginLeft: useFullHeaderTicker ? 0 : 8, marginRight: useFullHeaderTicker ? 0 : 8 }}>
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 20, ease: "linear", repeat: Infinity }}
              style={{ display: "flex", width: "max-content", alignItems: "center" }}
            >
              {Array.from({ length: useFullHeaderTicker ? 14 : 8 }).map((_, index) => (
                <span
                  key={index}
                  style={{
                    fontSize: isMobileNav ? 10 : 12,
                    letterSpacing: isMobileNav ? "0.18em" : "0.22em",
                    color: T.inkMid,
                    textTransform: "uppercase",
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                    marginRight: isMobileNav ? 20 : 28,
                  }}
                >
                  {brandTickerText}
                </span>
              ))}
            </motion.div>
          </div>
        ) : (
          <div className="nav-desk" style={{ alignItems: "center", gap: 36, display: showDesktopLinks ? "flex" : "none" }}>
            {navLinks.map(item => {
              const n = getNavItem(item);
              return (
              <a key={n.label} href={n.href}
                style={{ fontSize: 13, letterSpacing: "0.14em", fontWeight: 700, textTransform: "uppercase", color: T.inkMid }}
              >{n.label}</a>
              );
            })}
          </div>
        )}

        {/* ── Right actions ── */}
        {!useFullHeaderTicker && (
        <div style={{ display: "flex", alignItems: "center", gap: navGap, flexShrink: 0 }}>

          {/* Theme toggle */}
          {showThemeButton && (
          <motion.button
            onClick={onToggleTheme}
            whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}
            animate={{ background: T.bgAlt, color: T.inkMid, borderColor: T.border }}
            transition={{ duration: 0.35 }}
            style={{ border: "1px solid", borderRadius: 40, padding: isCompactNav ? "8px 10px" : "8px 14px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: showThemeLabel ? 7 : 0, fontSize: 11, minWidth: isCompactNav ? 38 : "auto" }}
          >
            <AnimatePresence mode="wait">
              <motion.span key={theme} initial={{ opacity: 0, rotate: -20 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 20 }} transition={{ duration: 0.2 }}>
                {theme === "light" ? <MoonIcon /> : <SunIcon />}
              </motion.span>
            </AnimatePresence>
            {showThemeLabel && (
              <span style={{ letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500 }}>
                {theme === "light" ? "Dark" : "Light"}
              </span>
            )}
          </motion.button>
          )}

          {/* Optional back link (T-Shape page) */}
          {showBackButton && (
            <motion.a
              href={backLink.href}
              whileHover={{ scale: 1.04 }}
              animate={{ borderColor: T.border, color: T.inkMid }}
              transition={{ duration: 0.35 }}
              style={{ border: "1px solid", padding: isTabletNav ? "9px 14px" : "9px 18px", borderRadius: 40, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}
            >
              {backLink.label}
            </motion.a>
          )}

          {/* Phone CTA */}
          {showPhoneButton && (
            <motion.a
              href="tel:8183322233"
              whileHover={{ scale: 1.04 }}
              animate={{ background: T.gold }}
              transition={{ duration: 0.35 }}
              style={{ color: "#fff", padding: "9px 22px", borderRadius: 40, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 700, display: "flex" }}
            >
              (818) 332-2233
            </motion.a>
          )}

        {/* Hamburger */}
        {showHamburger && (
          <button
            className="nav-mob"
            onClick={() => setNavOpen(v => !v)}
            aria-label={navOpen ? "Close menu" : "Open menu"}
            style={{
              background: "none",
              border: `1px solid ${T.border}`,
              borderRadius: 10,
              padding: isCompactNav ? "8px 10px" : "9px 12px",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              gap: 5,
              alignItems: "center",
              justifyContent: "center",
              minWidth: isCompactNav ? 40 : 46
            }}
          >
            <span style={{ display: "block", width: 20, height: 1.5, background: T.ink, borderRadius: 2 }} />
            <span style={{ display: "block", width: 20, height: 1.5, background: T.ink, borderRadius: 2 }} />
          </button>
        )}
        </div>
        )}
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
              padding: isCompactNav ? "20px 16px" : "24px 24px",
              display: "flex",
              flexDirection: "column",
              gap: 18
            }}
          >
            {navLinks.map(item => {
              const n = getNavItem(item);
              return (
              <a key={n.label} href={n.href} onClick={closeNav}
                style={{ fontSize: 13, letterSpacing: "0.13em", textTransform: "uppercase", color: T.inkMid, fontWeight: 700 }}
              >{n.label}</a>
              );
            })}
            <a href="tel:8183322233" onClick={closeNav}
              style={{ color: T.gold, fontWeight: 700 }}>(818) 332-2233</a>
            <button
              onClick={() => {
                onToggleTheme();
                closeNav();
              }}
              style={{ background: "none", border: "none", padding: 0, color: T.inkMuted, fontSize: 13, letterSpacing: "0.13em", textTransform: "uppercase", textAlign: "left", cursor: "pointer", fontWeight: 700 }}
            >
              {theme === "light" ? "Dark Mode" : "Light Mode"}
            </button>
            {backLink && (
              <Link href={backLink.href} onClick={closeNav}
                style={{ fontSize: 13, letterSpacing: "0.13em", textTransform: "uppercase", color: T.inkMuted, fontWeight: 700 }}>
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
        <div className="disp" style={{ fontSize: 14, color: T.gold, fontWeight: 700 }}>{tagline}</div>

        <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
          {navLinks.map(item => {
            const n = getNavItem(item);
            return (
            <a key={n.label} href={n.href}
              style={{ fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: T.inkMuted, fontWeight: 700 }}
            >{n.label}</a>
            );
          })}
        </div>

        <div style={{ fontSize: 10, color: T.inkMuted }}>© 2026 Gold Care Golden State Medical</div>
      </div>
    </motion.footer>
  );
}
