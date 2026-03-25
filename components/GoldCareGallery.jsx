"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { GoldCareNav, GoldCareFooter, THEMES, useTheme } from "./GoldCareHeaderFooter";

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

const MEDIA = [
  {
    type: "video",
    src: "/NOVA93_ARTEMIS01_CelluliteAd_SPANISH_A.mp4",
    poster: "/image (1).png",
    label: "Cellulite Treatment",
    sublabel: "NOVA93 · ARTEMIS01 · Spanish",
    span: "wide",
  },
  {
    type: "video",
    src: "/NOVA93_ARTEMIS03_B2C_C_SPANISH.mp4",
    poster: "/image (2).png",
    label: "Body Contouring",
    sublabel: "NOVA93 · ARTEMIS03 · Spanish",
    span: "tall",
  },
  {
    type: "image",
    src: "/image (1).png",
    label: "Treatment Room",
    span: "sq",
  },
  {
    type: "image",
    src: "/image.png",
    label: "T‑Shape 2 Device",
    span: "sq",
  },
  {
    type: "image",
    src: "/image (2).png",
    label: "Consultation Suite",
    span: "wide",
  },
  {
    type: "image",
    src: "/image (3).png",
    label: "Reception",
    span: "sq",
  },
  {
    type: "image",
    src: "/image (4).png",
    label: "Lab & Diagnostics",
    span: "sq",
  },
  {
    type: "image",
    src: "/image (5).png",
    label: "Wellness Suite",
    span: "sq",
  },
  {
    type: "image",
    src: "/image (6).png",
    label: "EKG Testing",
    span: "sq",
  },
  {
    type: "image",
    src: "/image (7).png",
    label: "Patient Care",
    span: "wide",
  },
  {
    type: "image",
    src: "/image (8).png",
    label: "Clinic Details",
    span: "sq",
  },
  {
    type: "video",
    src: "/T-Shape-Ad-Video.mp4",
    poster: "/image (3).png",
    label: "T-Shape Ad",
    sublabel: "Featured",
    span: "sq",
  },
];

function getSlotSpanStyle(span) {
  return {
    gridRow: span === "tall" ? "span 2" : "span 1",
    gridColumn: span === "wide" ? "span 2" : "span 1",
    height: "100%",
  };
}
 
// ── VIDEO PLACEHOLDER ────────────────────────────────────────────────────────
function VideoSlot({ item, T, index }) {
  const [hovered, setHovered] = useState(false);
 
  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ scale: 1.015 }}
      transition={{ duration: 0.3 }}
      style={{
        borderRadius: 20,
        overflow: "hidden",
        position: "relative",
        background: T.bgCard,
        border: `1px solid ${T.border}`,
        minHeight: item.span === "tall" ? 456 : 220,
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
      }}
    >
      {/* If real src provided, render video */}
      {item.src ? (
        <video
          src={item.src}
          poster={item.poster}
          controls
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      ) : (
        <>
          {/* Hatching background */}
          <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.04 }}>
            <defs>
              <pattern id={`hatch-v-${index}`} width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="28" stroke={T.gold} strokeWidth="1.2" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#hatch-v-${index})`} />
          </svg>
 
          {/* Subtle gold glow on hover */}
          <motion.div
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: "absolute", inset: 0,
              background: `radial-gradient(ellipse 70% 60% at 50% 50%, ${T.goldPale}, transparent 70%)`,
              pointerEvents: "none",
            }}
          />
 
          {/* Play icon */}
          <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
            <motion.div
              animate={{ scale: hovered ? 1.1 : 1, borderColor: hovered ? T.gold : `${T.gold}66` }}
              transition={{ duration: 0.3 }}
              style={{
                width: 64, height: 64, borderRadius: "50%",
                border: `1.5px solid`,
                display: "grid", placeItems: "center",
              }}
            >
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <polygon points="8,5 18,11 8,17" fill={T.gold} opacity="0.85" />
              </svg>
            </motion.div>
 
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: T.ink, letterSpacing: "0.04em" }}>{item.label}</div>
              {item.sublabel && (
                <div style={{ fontSize: 10, color: T.gold, letterSpacing: "0.16em", textTransform: "uppercase", marginTop: 4, opacity: 0.75 }}>
                  {item.sublabel}
                </div>
              )}
              <div style={{ fontSize: 10, color: T.inkMuted, marginTop: 6, letterSpacing: "0.12em", textTransform: "uppercase" }}>
                Video Preview
              </div>
            </div>
          </div>
        </>
      )}
    </motion.div>
  );
}
 
// ── IMAGE PLACEHOLDER ────────────────────────────────────────────────────────
function ImageSlot({ item, T, index }) {
  return (
    <motion.div
      whileHover={{ scale: 1.015 }}
      transition={{ duration: 0.3 }}
      style={{
        borderRadius: 20,
        overflow: "hidden",
        position: "relative",
        background: T.bgCard,
        border: `1px solid ${T.border}`,
        minHeight: item.span === "tall" ? 456 : 220,
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {item.src ? (
        <Image
          src={item.src}
          alt={item.label}
          fill
          sizes="(max-width: 520px) 100vw, (max-width: 860px) 50vw, 33vw"
          style={{ objectFit: "cover", display: "block" }}
        />
      ) : (
        <>
          <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.035 }}>
            <defs>
              <pattern id={`hatch-i-${index}`} width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="24" stroke={T.gold} strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#hatch-i-${index})`} />
          </svg>
 
          <div style={{ position: "relative", zIndex: 1, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              border: `1px solid ${T.gold}44`,
              display: "grid", placeItems: "center",
            }}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect x="2" y="4" width="16" height="12" rx="2" stroke={T.gold} strokeWidth="1.2" opacity="0.6" />
                <circle cx="7" cy="8.5" r="1.5" stroke={T.gold} strokeWidth="1" opacity="0.6" />
                <path d="M2 13l4-3 3 2.5 3-3.5 4 4" stroke={T.gold} strokeWidth="1" opacity="0.5" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: T.inkMuted, letterSpacing: "0.08em" }}>{item.label}</div>
              <div style={{ fontSize: 10, color: T.gold, letterSpacing: "0.18em", textTransform: "uppercase", marginTop: 4, opacity: 0.7 }}>Gallery Image</div>
            </div>
          </div>
        </>
      )}
    </motion.div>
  );
}
 

const GALLERY_NAV = ["About", "Services", "Providers", "Patients", "Contact"];

// Placeholder grid slots — swap src for real images later
const SLOTS = [
  { size: "tall",  label: "Treatment Room"         },
  { size: "wide",  label: "T‑Shape 2 Device"        },
  { size: "sq",    label: "Consultation"            },
  { size: "sq",    label: "Lab & Diagnostics"       },
  { size: "wide",  label: "Reception"               },
  { size: "tall",  label: "Patient Care"            },
  { size: "sq",    label: "Wellness Suite"          },
  { size: "sq",    label: "Body Contouring"         },
  { size: "sq",    label: "EKG Testing"             },
];

export default function GalleryPage() {
  const [theme, setTheme] = useTheme();
  const T = THEMES[theme];

  return (
    <motion.div
      animate={{ background: T.bg, color: T.ink }}
      transition={{ duration: 0.45 }}
      style={{ background: T.bg, color: T.ink, fontFamily: "'DM Sans', sans-serif", minHeight: "100vh" }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Libre+Caslon+Display&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth;scroll-padding-top:66px}
        a{text-decoration:none;color:inherit}
        ::-webkit-scrollbar{width:3px}
        ::-webkit-scrollbar-thumb{background:#C4982A}
        .disp{font-family:'Libre Caslon Display',Georgia,serif}
        .nav-desk{display:flex}
        .nav-mob{display:none}
        @media(max-width:860px){
          .nav-desk{display:none!important}
          .nav-mob{display:flex!important}
          .pad{padding:80px 24px!important}
          .footer-row{flex-direction:column!important;gap:16px!important;align-items:flex-start!important}
          .gallery-grid{grid-template-columns:1fr 1fr!important}
        }
        @media(max-width:520px){
          .gallery-grid{grid-template-columns:1fr!important}
        }
      `}</style>

      <GoldCareNav
        theme={theme}
        onToggleTheme={() => setTheme(t => t === "light" ? "dark" : "light")}
        navLinks={GALLERY_NAV}
        logoSubtitle="Golden State Medical"
        backLink={{ label: "← Main Site", href: "/" }}
      />

      {/* ── HERO ── */}
      <section style={{ paddingTop: 66, minHeight: "52vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none",
          background: `radial-gradient(ellipse 60% 70% at 80% 50%, ${T.goldPale}, transparent 65%)` }} />
        <div className="disp" style={{ position: "absolute", right: "-2%", top: "50%", transform: "translateY(-50%)",
          fontSize: "clamp(80px,14vw,200px)", color: T.ink, opacity: 0.03, userSelect: "none", pointerEvents: "none", whiteSpace: "nowrap" }}>
          GALLERY
        </div>

        <div style={{ position: "relative", zIndex: 2, maxWidth: 1360, width: "100%", padding: "80px 44px", margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.6 }}
            style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}>
            <div style={{ height: 1, width: 28, background: T.gold }} />
            <span style={{ fontSize: 10, letterSpacing: "0.24em", textTransform: "uppercase", color: T.gold, fontWeight: 500 }}>Our Space</span>
          </motion.div>

          {["A look", "inside our", "clinic."].map((line, i) => (
            <div key={line} style={{ overflow: "hidden" }}>
              <motion.div className="disp"
                initial={{ y: "105%" }} animate={{ y: 0 }}
                transition={{ delay: 0.3 + i * 0.11, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  fontSize: "clamp(48px,7vw,108px)", lineHeight: 1.02, letterSpacing: "-0.03em",
                  color: i === 2 ? T.gold : T.ink,
                  fontStyle: i === 2 ? "italic" : "normal",
                }}>
                {line}
              </motion.div>
            </div>
          ))}

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 0.7 }}
            style={{ fontSize: 15, lineHeight: 1.9, color: T.inkMuted, maxWidth: 460, fontWeight: 300, marginTop: 32 }}>
            A quick look at our Glendale facility, treatment spaces, and featured T-Shape media.
          </motion.p>
        </div>
      </section>

      {/* ── GALLERY INTRO ── */}
      <section>
        <motion.div animate={{ background: T.bgAlt, borderColor: T.border }}
          style={{ borderTop: `1px solid`, borderBottom: `1px solid` }} transition={{ duration: 0.4 }}>
          <div className="pad" style={{ padding: "48px 44px", maxWidth: 1360, margin: "0 auto" }}>
            <In>
              <motion.div animate={{ borderColor: T.gold, background: T.bgCard }}
                style={{ border: "1px solid", borderRadius: 24, padding: "40px 44px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 24 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  {/* animated pulse dot */}
                  <div style={{ position: "relative", width: 48, height: 48, flexShrink: 0 }}>
                    <motion.div
                      animate={{ scale: [1, 1.6, 1], opacity: [0.4, 0, 0.4] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                      style={{ position: "absolute", inset: 0, borderRadius: "50%", background: T.gold }} />
                    <div style={{ position: "absolute", inset: 8, borderRadius: "50%", background: T.gold }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: T.gold, fontWeight: 600, marginBottom: 5 }}>Now Showing</div>
                    <div className="disp" style={{ fontSize: 22, color: T.ink, lineHeight: 1.2 }}>Browse the clinic gallery</div>
                  </div>
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.8, color: T.inkMuted, maxWidth: 400, fontWeight: 300 }}>
                  Explore recent photos and promo clips from the Glendale office, or call to schedule an in-person visit.
                </p>
                <motion.a href="tel:8183322233" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  style={{ background: T.gold, color: "#fff", padding: "13px 32px", borderRadius: 50, fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, whiteSpace: "nowrap" }}>
                  Call Us
                </motion.a>
              </motion.div>
            </In>
          </div>
        </motion.div>
      </section>

      {/* ── PLACEHOLDER GRID ── */}
     <section>
        <motion.div animate={{ background: T.surface }} transition={{ duration: 0.4 }}>
          <div className="pad" style={{ padding: "80px 44px 120px", maxWidth: 1360, margin: "0 auto" }}>

 
            {/* Grid */}
            <div
              className="gallery-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 16,
                gridAutoRows: "220px",
                alignItems: "stretch",
              }}
            >
              {MEDIA.map((item, i) => (
                <In key={i} d={i * 0.05}>
                  <div style={getSlotSpanStyle(item.span)}>
                    {item.type === "video"
                      ? <VideoSlot item={item} T={T} index={i} />
                      : <ImageSlot item={item} T={T} index={i} />
                    }
                  </div>
                </In>
              ))}
            </div>
 
            {/* Swap instructions callout */}
            
          </div>
        </motion.div>
      </section>

      {/* ── CONTACT STRIP ── */}
      <section>
        <motion.div animate={{ background: T.bgAlt, borderColor: T.border }}
          style={{ borderTop: "1px solid" }} transition={{ duration: 0.4 }}>
          <div className="pad" style={{ padding: "80px 44px", maxWidth: 1360, margin: "0 auto" }}>
            <In>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 24 }}>
                <div>
                  <div style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: T.gold, fontWeight: 500, marginBottom: 10 }}>Want to see the space in person?</div>
                  <h2 className="disp" style={{ fontSize: "clamp(28px,3.5vw,52px)", fontWeight: 400, color: T.ink, lineHeight: 1.1 }}>
                    Come visit us in <em style={{ color: T.gold }}>Glendale.</em>
                  </h2>
                  <p style={{ fontSize: 14, color: T.inkMuted, fontWeight: 300, marginTop: 14, lineHeight: 1.8 }}>
                    800 S Central Ave, Suite 308 · Glendale, CA 91204 · Mon–Fri, 9AM–5PM
                  </p>
                </div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <motion.a href="tel:8183322233" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                    style={{ background: T.gold, color: "#fff", padding: "13px 32px", borderRadius: 50, fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700 }}>
                    Call (818) 332-2233
                  </motion.a>
                  <motion.a href="/"
                    style={{ border: `1px solid ${T.border}`, color: T.inkMid, padding: "13px 32px", borderRadius: 50, fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 500, transition: "border-color .2s, color .2s" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = T.gold; e.currentTarget.style.color = T.gold; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.inkMid; }}>
                    ← Main Site
                  </motion.a>
                </div>
              </div>
            </In>
          </div>
        </motion.div>
      </section>

      <GoldCareFooter
        theme={theme}
        navLinks={GALLERY_NAV}
        tagline="Gold Care ✦ Gallery"
      />
    </motion.div>
  );
}
