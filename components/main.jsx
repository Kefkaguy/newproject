"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GoldCareNav, GoldCareFooter, THEMES, useTheme, MoonIcon, SunIcon } from "./GoldCareHeaderFooter";

function HeroChoiceCard({ T, eyebrow, title, accent, description, points, primary, secondary, href, media }) {
  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: `0 26px 70px ${T.gold}18` }}
      transition={{ duration: 0.25 }}
      style={{
        border: `1px solid ${T.border}`,
        borderRadius: 30,
        overflow: "hidden",
        background: T.bgCard,
        display: "flex",
        flexDirection: "column",
        minHeight: 470,
        height: "100%",
      }}
    >
      <div style={{ position: "relative", height: 210, overflow: "hidden", background: "#000" }}>
        {media}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.55), rgba(0,0,0,0.1) 50%, transparent)" }} />
        <div style={{ position: "absolute", left: 26, right: 26, bottom: 24 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, borderRadius: 999, border: `1px solid ${T.gold}88`, background: "rgba(12,10,8,0.45)", color: "#fff", padding: "7px 14px", fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700 }}>
            {eyebrow}
          </div>
        </div>
      </div>

      <div style={{ padding: "24px 24px 26px", display: "flex", flexDirection: "column", flex: 1 }}>
        <h2 className="disp" style={{ fontSize: "clamp(34px,4vw,56px)", lineHeight: 1.02, color: T.ink, fontWeight: 400 }}>
          {title}
          <br />
          <em style={{ color: T.gold }}>{accent}</em>
        </h2>
        <p style={{ marginTop: 18, fontSize: 14, lineHeight: 1.85, color: T.inkMuted, fontWeight: 400, maxWidth: 520 }}>
          {description}
        </p>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 22 }}>
          {points.map((point) => (
            <span key={point} style={{ fontSize: 9, letterSpacing: "0.16em", textTransform: "uppercase", color: T.gold, border: `1px solid ${T.gold}66`, borderRadius: 999, padding: "6px 12px", fontWeight: 700 }}>
              {point}
            </span>
          ))}
        </div>

        <div className="hero-btns" style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: "auto", paddingTop: 28 }}>
          <Link href={href} style={{ background: T.ink, color: T.bgCard, padding: "15px 26px", borderRadius: 999, fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, textDecoration: "none" }}>
            {primary}
          </Link>
          <a href={secondary.href} style={{ border: `1px solid ${T.border}`, color: T.inkMid, padding: "15px 26px", borderRadius: 999, fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 600, textDecoration: "none" }}>
            {secondary.label}
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Main() {
  const [theme, setTheme] = useTheme();
  const T = THEMES[theme];

  return (
    <motion.div
      animate={{ background: T.bg, color: T.ink }}
      transition={{ duration: 0.45 }}
      style={{ background: T.bg, color: T.ink, fontFamily: "'DM Sans', sans-serif", minHeight: "100vh" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Libre+Caslon+Display&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        html { scroll-behavior: smooth; scroll-padding-top: 66px; }
        a{text-decoration:none;color:inherit}
        ::-webkit-scrollbar{width:3px}
        ::-webkit-scrollbar-thumb{background:#C4982A}
        .disp{font-family:'Libre Caslon Display',Georgia,serif}
        .nav-desk{display:flex}
        .nav-mob{display:none}
        @media(max-width:860px){
          .nav-desk{display:none!important}
          .nav-mob{display:flex!important}
          .hero-title{font-size:clamp(44px,11vw,84px)!important}
          .hero-split-grid{grid-template-columns:1fr!important}
        }
        @media(max-width:520px){
          .hero-btns{flex-direction:column!important}
          .hero-btns a{text-align:center!important}
        }
      `}</style>

      <GoldCareNav
        theme={theme}
        onToggleTheme={() => setTheme((current) => (current === "light" ? "dark" : "light"))}
        navLinks={[]}
        logoSubtitle="Golden State Medical"
        brandTickerText="Gold Care Golden State Medical (818) 332-2233"
        hideThemeButton
        hidePhoneButton
        hideLogo
      />

      <section style={{ position: "relative", overflow: "hidden", paddingTop: 88, paddingBottom: 28, minHeight: "calc(100svh - 66px)" }}>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: `radial-gradient(ellipse 55% 45% at 10% 18%, ${T.goldPale}, transparent 70%), radial-gradient(ellipse 50% 40% at 85% 10%, ${T.goldPale}88, transparent 75%)` }} />
        <div style={{ maxWidth: 1360, margin: "0 auto", padding: "0 44px", position: "relative", zIndex: 1 }}>
          <motion.button
            onClick={() => setTheme((current) => (current === "light" ? "dark" : "light"))}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            style={{
              position: "absolute",
              top: 0,
              right: 44,
              border: `1px solid ${T.border}`,
              borderRadius: 40,
              padding: "9px 16px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: T.bgAlt,
              color: T.inkMid,
              fontSize: 11,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontWeight: 700,
            }}
          >
            {theme === "light" ? <MoonIcon /> : <SunIcon />}
            <span>{theme === "light" ? "Dark" : "Light"}</span>
          </motion.button>

          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 12 }}>
            <div style={{ height: 1, width: 28, background: T.gold }} />
            <span style={{ fontSize: 10, letterSpacing: "0.24em", textTransform: "uppercase", color: T.gold, fontWeight: 700 }}>Choose your experience</span>
          </div>
          <h1 className="disp hero-title" style={{ fontSize: "clamp(42px,7vw,92px)", lineHeight: 0.98, color: T.ink, fontWeight: 400, maxWidth: 980 }}>
            Gold Care and
            <br />
            <em style={{ color: T.gold }}>T-Shape 2</em>
          </h1>
          <p style={{ marginTop: 16, maxWidth: 720, fontSize: 15, lineHeight: 1.75, color: T.inkMuted, fontWeight: 400 }}>
            Start with primary care or jump straight into body contouring.
          </p>

          <div className="hero-split-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 22, marginTop: 26 }}>
            <HeroChoiceCard
              T={T}
              eyebrow="Primary Care"
              title="Gold Care"
              accent="Golden State Medical"
              description="Comprehensive care for adults and seniors with preventive visits, chronic disease management, diagnostics, and continuity you can rely on."
              points={["Glendale, CA", "Adults & Seniors", "Same office"]}
              primary="Enter Gold Care"
              secondary={{ href: "/gold-care#services", label: "View Services" }}
              href="/gold-care"
              media={
                <div style={{ width: "100%", height: "100%", background: `linear-gradient(135deg, ${T.ink} 0%, ${T.inkMid} 42%, ${T.gold} 140%)`, display: "flex", alignItems: "flex-end", padding: 28 }}>
                  <div style={{ color: "#fff" }}>
                    <div style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", opacity: 0.76 }}>Gold Care</div>
                    <div className="disp" style={{ fontSize: "clamp(34px,5vw,58px)", lineHeight: 0.98, marginTop: 10 }}>Whole-person care.</div>
                  </div>
                </div>
              }
            />

            <HeroChoiceCard
              T={T}
              eyebrow="Body Contouring"
              title="T-Shape 2"
              accent="Technology"
              description="FDA-cleared body contouring with no surgery and no downtime. Explore the full treatment page, videos, and photo gallery from one place."
              points={["No Surgery", "No Downtime", "Gallery + Videos"]}
              primary="Enter T-Shape"
              secondary={{ href: "/t-shape#gallery", label: "Open Gallery" }}
              href="/t-shape"
              media={
                <video
                  src="/T-Shape-Ad-Video.mp4"
                  playsInline
                  muted
                  autoPlay
                  loop
                  preload="metadata"
                  poster="/image.png"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              }
            />
          </div>
        </div>
      </section>

      <GoldCareFooter theme={theme} navLinks={[]} tagline="Gold Care - Golden State Medical" />
    </motion.div>
  );
}
