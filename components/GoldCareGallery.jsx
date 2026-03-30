"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import Image from "next/image";
import { GoldCareNav, GoldCareFooter, THEMES, useTheme } from "./GoldCareHeaderFooter";

function useInV() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return [ref, inView];
}

function In({ children, d = 0, y = 28, x = 0 }) {
  const [ref, inView] = useInV();
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y, x }}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.8, delay: d, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

const MEDIA = [
  { src: "/image (1).png", label: "Treatment Room", span: "sq" },
  { src: "/image.png", label: "T-Shape 2 Device", span: "sq" },
  { src: "/image (2).png", label: "Consultation Suite", span: "wide" },
  { src: "/image (3).png", label: "Reception", span: "sq" },
  { src: "/image (4).png", label: "Lab & Diagnostics", span: "sq" },
  { src: "/image (5).png", label: "Wellness Suite", span: "sq" },
  { src: "/image (6).png", label: "EKG Testing", span: "sq" },
  { src: "/image (7).png", label: "Patient Care", span: "wide" },
  { src: "/image (8).png", label: "Clinic Details", span: "sq" },
];

const GALLERY_NAV = ["Gallery", "Visit"];

function getSlotSpanStyle(span) {
  return {
    gridRow: span === "tall" ? "span 2" : "span 1",
    gridColumn: span === "wide" ? "span 2" : "span 1",
    height: "100%",
  };
}

function ImageSlot({ item, T, onOpen }) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.25 }}
      onClick={() => onOpen(item)}
      style={{
        width: "100%",
        height: "100%",
        borderRadius: 22,
        overflow: "hidden",
        position: "relative",
        background: T.bgCard,
        border: `1px solid ${T.border}`,
        minHeight: item.span === "tall" ? 456 : 220,
        cursor: "pointer",
        padding: 0,
      }}
    >
      <Image
        src={item.src}
        alt={item.label}
        fill
        sizes="(max-width: 520px) 100vw, (max-width: 860px) 50vw, 33vw"
        style={{ objectFit: "cover", display: "block" }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.06) 45%, rgba(0,0,0,0) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 18,
          right: 18,
          bottom: 16,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div style={{ textAlign: "left" }}>
          <div className="disp" style={{ fontSize: 18, color: "#fff", lineHeight: 1.1 }}>
            {item.label}
          </div>
          <div style={{ fontSize: 10, color: "rgba(255,255,255,0.78)", letterSpacing: "0.18em", textTransform: "uppercase", marginTop: 6, fontWeight: 700 }}>
            Tap To Enlarge
          </div>
        </div>
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 999,
            border: "1px solid rgba(255,255,255,0.45)",
            background: "rgba(255,255,255,0.12)",
            color: "#fff",
            display: "grid",
            placeItems: "center",
            flexShrink: 0,
            fontSize: 18,
          }}
        >
          +
        </div>
      </div>
    </motion.button>
  );
}

function Lightbox({ item, T, onClose }) {
  if (!item) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(8, 6, 4, 0.82)",
          zIndex: 300,
          padding: "32px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.98 }}
          transition={{ duration: 0.25 }}
          onClick={(event) => event.stopPropagation()}
          style={{
            width: "min(1100px, 100%)",
            maxHeight: "calc(100vh - 64px)",
            background: T.bgCard,
            border: `1px solid ${T.border}`,
            borderRadius: 24,
            overflow: "hidden",
            boxShadow: "0 24px 80px rgba(0,0,0,0.28)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "18px 20px", borderBottom: `1px solid ${T.border}` }}>
            <div>
              <div className="disp" style={{ fontSize: 24, color: T.ink }}>{item.label}</div>
              <div style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: T.gold, marginTop: 4, fontWeight: 700 }}>Clinic Gallery</div>
            </div>
            <button
              type="button"
              onClick={onClose}
              style={{
                border: `1px solid ${T.border}`,
                background: T.bg,
                color: T.ink,
                width: 42,
                height: 42,
                borderRadius: 999,
                cursor: "pointer",
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              x
            </button>
          </div>
          <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 10", background: "#000" }}>
            <Image
              src={item.src}
              alt={item.label}
              fill
              sizes="100vw"
              style={{ objectFit: "contain" }}
            />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function GalleryPage() {
  const [theme, setTheme] = useTheme();
  const [selectedImage, setSelectedImage] = useState(null);
  const T = THEMES[theme];

  return (
    <motion.div
      animate={{ background: T.bg, color: T.ink }}
      transition={{ duration: 0.45 }}
      style={{ background: T.bg, color: T.ink, fontFamily: "'DM Sans', sans-serif", minHeight: "100vh" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Libre+Caslon+Display&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth;scroll-padding-top:66px}
        a{text-decoration:none;color:inherit}
        button{font:inherit}
        ::-webkit-scrollbar{width:3px}
        ::-webkit-scrollbar-thumb{background:#C4982A}
        .disp{font-family:'Libre Caslon Display',Georgia,serif}
        @media(max-width:860px){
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
        onToggleTheme={() => setTheme((value) => (value === "light" ? "dark" : "light"))}
        navLinks={GALLERY_NAV}
        logoSubtitle="Golden State Medical"
        backLink={{ label: "< Main Site", href: "/" }}
      />

      <section id="gallery" style={{ paddingTop: 66, minHeight: "52vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: `radial-gradient(ellipse 60% 70% at 80% 50%, ${T.goldPale}, transparent 65%)`,
          }}
        />
        <div className="disp" style={{ position: "absolute", right: "-2%", top: "50%", transform: "translateY(-50%)", fontSize: "clamp(80px,14vw,200px)", color: T.ink, opacity: 0.03, userSelect: "none", pointerEvents: "none", whiteSpace: "nowrap" }}>
          GALLERY
        </div>

        <div style={{ position: "relative", zIndex: 2, maxWidth: 1360, width: "100%", padding: "80px 44px", margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.6 }} style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}>
            <div style={{ height: 1, width: 28, background: T.gold }} />
            <span style={{ fontSize: 10, letterSpacing: "0.24em", textTransform: "uppercase", color: T.gold, fontWeight: 700 }}>Photo Gallery</span>
          </motion.div>

          {["A look", "inside our", "clinic."].map((line, index) => (
            <div key={line} style={{ overflow: "hidden" }}>
              <motion.div
                className="disp"
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.3 + index * 0.11, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                style={{ fontSize: "clamp(48px,7vw,108px)", lineHeight: 1.02, letterSpacing: "-0.03em", color: index === 2 ? T.gold : T.ink, fontStyle: index === 2 ? "italic" : "normal" }}
              >
                {line}
              </motion.div>
            </div>
          ))}

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.7 }}
            style={{ fontSize: 15, lineHeight: 1.9, color: T.inkMuted, maxWidth: 520, fontWeight: 400, marginTop: 32 }}
          >
            Click any image to open it larger. This page is now just for pictures, so it stays simple and easy to browse.
          </motion.p>
        </div>
      </section>

      <section>
        <motion.div animate={{ background: T.bgAlt, borderColor: T.border }} style={{ borderTop: "1px solid", borderBottom: "1px solid" }} transition={{ duration: 0.4 }}>
          <div className="pad" style={{ padding: "48px 44px", maxWidth: 1360, margin: "0 auto" }}>
            <In>
              <motion.div animate={{ borderColor: T.gold, background: T.bgCard }} style={{ border: "1px solid", borderRadius: 24, padding: "36px 40px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 24 }}>
                <div>
                  <div style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: T.gold, fontWeight: 700, marginBottom: 8 }}>Picture Gallery</div>
                  <div className="disp" style={{ fontSize: 24, color: T.ink, lineHeight: 1.15 }}>Browse clinic photos without the extra clutter</div>
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.8, color: T.inkMuted, maxWidth: 420, fontWeight: 400 }}>
                  Treatment rooms, front desk, diagnostics, and clinic details are all here in one cleaner photo grid.
                </p>
              </motion.div>
            </In>
          </div>
        </motion.div>
      </section>

      <section>
        <motion.div animate={{ background: T.surface }} transition={{ duration: 0.4 }}>
          <div className="pad" style={{ padding: "80px 44px 120px", maxWidth: 1360, margin: "0 auto" }}>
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
              {MEDIA.map((item, index) => (
                <In key={item.src} d={index * 0.05}>
                  <div style={getSlotSpanStyle(item.span)}>
                    <ImageSlot item={item} T={T} onOpen={setSelectedImage} />
                  </div>
                </In>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <section id="visit">
        <motion.div animate={{ background: T.bgAlt, borderColor: T.border }} style={{ borderTop: "1px solid" }} transition={{ duration: 0.4 }}>
          <div className="pad" style={{ padding: "80px 44px", maxWidth: 1360, margin: "0 auto" }}>
            <In>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 24 }}>
                <div>
                  <div style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: T.gold, fontWeight: 700, marginBottom: 10 }}>Want to see the space in person?</div>
                  <h2 className="disp" style={{ fontSize: "clamp(28px,3.5vw,52px)", fontWeight: 400, color: T.ink, lineHeight: 1.1 }}>
                    Come visit us in <em style={{ color: T.gold }}>Glendale.</em>
                  </h2>
                  <p style={{ fontSize: 14, color: T.inkMuted, fontWeight: 400, marginTop: 14, lineHeight: 1.8 }}>
                    800 S Central Ave, Suite 308 · Glendale, CA 91204 · Mon-Fri, 9AM-5PM
                  </p>
                </div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <motion.a href="tel:8183322233" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} style={{ background: T.gold, color: "#fff", padding: "13px 32px", borderRadius: 50, fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700 }}>
                    Call (818) 332-2233
                  </motion.a>
                  <motion.a href="mailto:goldcaregs@gmail.com" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} style={{ border: `1px solid ${T.border}`, color: T.inkMid, padding: "13px 28px", borderRadius: 50, fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700 }}>
                    goldcaregs@gmail.com
                  </motion.a>
                </div>
              </div>
            </In>
          </div>
        </motion.div>
      </section>

      <GoldCareFooter theme={theme} navLinks={GALLERY_NAV} tagline="Gold Care * Gallery" />
      <Lightbox item={selectedImage} T={T} onClose={() => setSelectedImage(null)} />
    </motion.div>
  );
}
