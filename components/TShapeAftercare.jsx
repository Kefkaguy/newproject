"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { GoldCareNav, GoldCareFooter, THEMES, useTheme } from "./GoldCareHeaderFooter";

const TSHAPE_AFTERCARE_NAV = [
  { label: "Technology", href: "/t-shape#technology" },
  { label: "Treatments", href: "/t-shape#treatments" },
  { label: "Gallery", href: "/t-shape#gallery" },
  { label: "Consultation", href: "/t-shape#consultation" },
  { label: "Aftercare", href: "#aftercare" },
  { label: "Book", href: "/t-shape#book" },
];

const PDF_PAGES = [
  {
    title: "Pre and Post-Care Instructions",
    eyebrow: "Care Sheet",
    src: "/tshape-aftercare-pdfs/pre-post-care-1.png",
  },
  {
    title: "Body Types and Treatment Areas",
    eyebrow: "Treatment Guide",
    src: "/tshape-aftercare-pdfs/body-types-guide-1.png",
  },
  {
    title: "Suitability Chart",
    eyebrow: "Area Response",
    src: "/tshape-aftercare-pdfs/body-types-guide-2.png",
  },
];

const CARE_STEPS = [
  {
    title: "Before your visit",
    eyebrow: "Pre-care",
    items: [
      "Avoid AHA/BHA, retinol, harsh skincare, perfume, and chemical-heavy products.",
      "Skip sauna, steam, and heavy heat for 24 hours before treatment.",
      "Hydrate well. Drink 1.5 to 2 L of water daily, plus one glass about an hour before.",
      "Arrive with clean skin. For facial sessions, avoid heavy makeup that day.",
    ],
  },
  {
    title: "After your session",
    eyebrow: "Aftercare",
    items: [
      "Avoid AHA/BHA for 48 hours and avoid scrubs, peels, or abrasive skincare for one week.",
      "Use the product recommended by your technician to nourish the treated skin.",
      "Avoid hot baths, sauna, steam, heavy sweating, and heat exposure for 24 to 48 hours.",
      "Drink water, keep meals light, and monitor food intake during the first 24 hours.",
    ],
  },
  {
    title: "For best results",
    eyebrow: "Treatment series",
    items: [
      "Follow up within 48 to 72 hours when recommended.",
      "Wear broad-spectrum sunscreen and limit strong sun exposure.",
      "Keep follow-up appointments so progress and maintenance can be adjusted.",
      "Call Gold Care if redness, swelling, discomfort, or unusual symptoms concern you.",
    ],
  },
];

const AREA_GUIDES = [
  { area: "Abdomen", bestFor: "Skin laxity, fat reduction, contouring" },
  { area: "Thighs", bestFor: "Cellulite reduction and smoothing" },
  { area: "Glutes", bestFor: "Lifting, firming, cellulite reduction" },
  { area: "Arms", bestFor: "Skin tightening and contouring" },
  { area: "Face / Neck", bestFor: "Lifting, tone, rejuvenation" },
  { area: "Love Handles", bestFor: "Contouring and reducing muffin top" },
];

function SectionLabel({ children, T }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
      <div style={{ height: 1, width: 28, background: T.gold }} />
      <span style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: T.gold, fontWeight: 700 }}>{children}</span>
    </div>
  );
}

function CareCard({ group, T }) {
  return (
    <motion.article
      whileHover={{ y: -4, boxShadow: `0 22px 64px ${T.gold}1F` }}
      transition={{ duration: 0.25 }}
      style={{ border: `1px solid ${T.border}`, borderRadius: 24, background: T.bgCard, padding: "30px 28px", height: "100%" }}
    >
      <div style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: T.gold, fontWeight: 800, marginBottom: 10 }}>
        {group.eyebrow}
      </div>
      <h2 className="disp" style={{ fontSize: "clamp(25px,3vw,36px)", lineHeight: 1.1, color: T.ink, fontWeight: 400, marginBottom: 20 }}>
        {group.title}
      </h2>
      <div style={{ display: "grid", gap: 14 }}>
        {group.items.map((item) => (
          <div key={item} style={{ display: "grid", gridTemplateColumns: "12px 1fr", gap: 12, alignItems: "start" }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: T.gold, marginTop: 9 }} />
            <p style={{ fontSize: 15, lineHeight: 1.65, color: T.inkMuted, fontWeight: 500 }}>{item}</p>
          </div>
        ))}
      </div>
    </motion.article>
  );
}

function PdfReferenceCard({ page, T, onOpen }) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(page)}
      style={{ display: "block", width: "100%", height: "100%", textAlign: "left", border: 0, background: "transparent", padding: 0, cursor: "pointer", font: "inherit" }}
    >
      <motion.div
        whileHover={{ y: -3, borderColor: T.gold }}
        transition={{ duration: 0.2 }}
        style={{ border: `1px solid ${T.border}`, borderRadius: 18, background: T.bgCard, padding: "18px", height: "100%" }}
      >
        <div style={{ display: "grid", gridTemplateColumns: "84px 1fr", gap: 16, alignItems: "center" }}>
          <div style={{ borderRadius: 12, overflow: "hidden", background: "#fff", border: `1px solid ${T.borderSub}` }}>
            <Image
              src={page.src}
              alt={page.title}
              width={1530}
              height={1980}
              loading="lazy"
              style={{ display: "block", width: "100%", height: "auto" }}
            />
          </div>
          <div>
            <div style={{ fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: T.gold, fontWeight: 800, marginBottom: 8 }}>
              Original Sheet
            </div>
            <div style={{ color: T.ink, fontWeight: 800, fontSize: 14, lineHeight: 1.35 }}>{page.title}</div>
            <div style={{ color: T.inkMuted, fontSize: 12, lineHeight: 1.5, marginTop: 6 }}>Tap to enlarge</div>
          </div>
        </div>
      </motion.div>
    </motion.button>
  );
}

function PdfLightbox({ page, T, onClose }) {
  return (
    <AnimatePresence>
      {page && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 300,
            background: "rgba(8, 6, 4, 0.84)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 24,
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.24 }}
            onClick={(event) => event.stopPropagation()}
            style={{
              width: "min(1120px, 100%)",
              maxHeight: "92vh",
              border: `1px solid ${T.border}`,
              borderRadius: 24,
              overflow: "hidden",
              background: T.bgCard,
              boxShadow: "0 24px 80px rgba(0,0,0,0.32)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "14px 18px", borderBottom: `1px solid ${T.border}` }}>
              <div>
                <div style={{ fontSize: 10, color: T.gold, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 800, marginBottom: 6 }}>
                  {page.eyebrow}
                </div>
                <div style={{ fontSize: 14, fontWeight: 800, color: T.ink }}>{page.title}</div>
              </div>
              <button
                type="button"
                onClick={onClose}
                style={{
                  border: `1px solid ${T.border}`,
                  borderRadius: 999,
                  background: T.bg,
                  color: T.ink,
                  padding: "8px 14px",
                  cursor: "pointer",
                  fontSize: 11,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  fontWeight: 800,
                }}
              >
                Close
              </button>
            </div>
            <div style={{ position: "relative", width: "100%", height: "min(78vh, 900px)", background: "#fff" }}>
              <Image
                src={page.src}
                alt={page.title}
                fill
                sizes="100vw"
                style={{ objectFit: "contain" }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function TShapeAftercarePage() {
  const [theme, setTheme] = useTheme();
  const [selectedPdf, setSelectedPdf] = useState(null);
  const T = THEMES[theme];

  return (
    <motion.div style={{ minHeight: "100vh", background: T.bg, color: T.ink, transition: "background 0.3s ease, color 0.3s ease" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Libre+Caslon+Display&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        html { scroll-behavior: smooth; scroll-padding-top: 66px; }
        a{text-decoration:none;color:inherit}
        button{font:inherit}
        .disp{font-family:'Libre Caslon Display',Georgia,serif}
        .nav-desk{display:flex}
        .nav-mob{display:none}
        @media(max-width:1180px){.nav-desk{display:none!important}.nav-mob{display:flex!important}}
        @media(max-width:860px){
          .pad{padding:76px 24px!important}
          .hero-grid{grid-template-columns:1fr!important}
          .care-grid,.area-grid,.pdf-grid{grid-template-columns:1fr!important}
          .footer-row{flex-direction:column!important;gap:16px!important;align-items:flex-start!important}
        }
      `}</style>

      <GoldCareNav
        theme={theme}
        onToggleTheme={() => setTheme(t => t === "light" ? "dark" : "light")}
        navLinks={TSHAPE_AFTERCARE_NAV}
        logoTitle="T-Shape"
        logoSubtitle="Aftercare"
        hideLogoBadge
      />

      <section id="aftercare" style={{ position: "relative", overflow: "hidden", paddingTop: 66 }}>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: `radial-gradient(ellipse 70% 55% at 82% 20%, ${T.goldPale}, transparent 64%)`, opacity: theme === "light" ? 1 : 0.45 }} />
        <div className="pad" style={{ maxWidth: 1360, margin: "0 auto", padding: "120px 44px 84px", position: "relative", zIndex: 1 }}>
          <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 54, alignItems: "end" }}>
            <div>
              <SectionLabel T={T}>T-Shape 2 Aftercare</SectionLabel>
              <h1 className="disp" style={{ fontSize: "clamp(46px,7vw,104px)", lineHeight: 1, fontWeight: 400, color: T.ink, marginBottom: 26 }}>
                Simple care guide <em style={{ color: T.gold }}>for T-Shape.</em>
              </h1>
            </div>
            <motion.div animate={{ background: T.bgCard, borderColor: T.border }} style={{ border: "1px solid", borderRadius: 26, padding: "30px 32px" }}>
              <div style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: T.gold, fontWeight: 800, marginBottom: 12 }}>
                Quick Reminder
              </div>
              <p style={{ fontSize: 16, lineHeight: 1.75, color: T.inkMuted, fontWeight: 500 }}>
                Hydrate, avoid heat, protect your skin, and follow the technician&apos;s product and follow-up instructions.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section>
        <motion.div animate={{ background: T.bgAlt, borderColor: T.border }} style={{ borderTop: "1px solid", borderBottom: "1px solid" }}>
          <div className="pad" style={{ maxWidth: 1360, margin: "0 auto", padding: "90px 44px" }}>
            <div className="care-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 20, alignItems: "stretch" }}>
              {CARE_STEPS.map((group) => (
                <CareCard key={group.title} group={group} T={T} />
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <section>
        <div className="pad" style={{ maxWidth: 1360, margin: "0 auto", padding: "90px 44px" }}>
          <SectionLabel T={T}>Treatment Areas</SectionLabel>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 28, alignItems: "end", flexWrap: "wrap", marginBottom: 34 }}>
            <h2 className="disp" style={{ fontSize: "clamp(32px,4vw,56px)", lineHeight: 1.1, color: T.ink, fontWeight: 400, maxWidth: 560 }}>
              What T-Shape is commonly used <em style={{ color: T.gold }}>to target.</em>
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: T.inkMuted, fontWeight: 500, maxWidth: 360 }}>
              Your technician will choose the handpiece and protocol based on the area, skin laxity, cellulite, and contouring goal.
            </p>
          </div>
          <div className="area-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 16 }}>
            {AREA_GUIDES.map((item) => (
              <motion.div key={item.area} whileHover={{ y: -3 }} style={{ border: `1px solid ${T.border}`, borderRadius: 18, background: T.bgCard, padding: "22px 24px" }}>
                <div className="disp" style={{ color: T.ink, fontSize: 25, lineHeight: 1.1, marginBottom: 10 }}>{item.area}</div>
                <div style={{ color: T.inkMuted, fontSize: 14, lineHeight: 1.65, fontWeight: 600 }}>{item.bestFor}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <motion.div animate={{ background: T.bgAlt, borderColor: T.border }} style={{ borderTop: "1px solid", borderBottom: "1px solid" }}>
          <div className="pad" style={{ maxWidth: 1360, margin: "0 auto", padding: "72px 44px" }}>
            <SectionLabel T={T}>Original PDF Sheets</SectionLabel>
            <div className="pdf-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 16 }}>
              {PDF_PAGES.map((page) => (
                <PdfReferenceCard key={page.src} page={page} T={T} onOpen={setSelectedPdf} />
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <section>
        <div className="pad" style={{ maxWidth: 1360, margin: "0 auto", padding: "86px 44px" }}>
          <motion.div animate={{ background: T.bgCard, borderColor: T.gold }} style={{ border: "1px solid", borderRadius: 26, padding: "38px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, flexWrap: "wrap" }}>
            <div>
              <div style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: T.gold, fontWeight: 800, marginBottom: 10 }}>Questions before your visit?</div>
              <div className="disp" style={{ fontSize: "clamp(28px,3vw,42px)", color: T.ink, lineHeight: 1.1 }}>Call Gold Care before your session.</div>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <motion.a href="tel:8183322233" whileHover={{ scale: 1.03 }} style={{ background: T.gold, color: "#fff", padding: "15px 28px", borderRadius: 50, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 800 }}>
                Call (818) 332-2233
              </motion.a>
              <Link href="/t-shape#book" style={{ border: `1px solid ${T.border}`, color: T.inkMid, padding: "15px 28px", borderRadius: 50, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 800 }}>
                Book T-Shape
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <GoldCareFooter
        theme={theme}
        navLinks={TSHAPE_AFTERCARE_NAV}
        tagline="Gold Care - T-Shape 2 Aftercare"
      />
      <PdfLightbox page={selectedPdf} T={T} onClose={() => setSelectedPdf(null)} />
    </motion.div>
  );
}
