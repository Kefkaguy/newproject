"use client";
import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { GoldCareNav, GoldCareFooter, THEMES, useTheme } from "./GoldCareHeaderFooter";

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
const HOME_NAV = ["About", "Services", "Providers", "Patients", "Contact"];

// ── SERVICES — sourced from elevatehealthgroup.com ────────────────────────────
const SERVICES = [
  {
    cat: "Primary Care",
    icon: "♥",
    desc: "Comprehensive annual checkups, urgent visits, and preventive care for adults and seniors.",
    items: [
      { label: "Adult Physical Exam",     detail: "Complete health assessments, vital signs evaluation & preventive screenings" },
      { label: "Adult Urgent Care",       detail: "Immediate care for non-emergency medical issues — minimal wait times" },
      { label: "Annual physicals",        detail: "Routine wellness exams to keep you ahead of your health" },
      { label: "Well-woman exams",        detail: "Comprehensive gynecological wellness and preventive screenings" },
      { label: "Cancer Screening",        detail: "Galleri® multi-cancer early detection — screens 50+ cancer types with one blood test" },
      { label: "COVID-19 Testing",        detail: "PCR, rapid & antibody testing with fast turnaround and travel documentation" },
      { label: "Senior primary care",     detail: "Medicare wellness visits and attentive geriatric support" },
      { label: "Preventive screenings",   detail: "Age-appropriate screenings to catch issues before they escalate" },
      { label: "Referral to specialists", detail: "Coordinated specialist referrals when needed" },
    ],
  },
  {
    cat: "Diagnostics & Testing",
    icon: "◎",
    desc: "In-house lab, imaging, and cardiac testing for fast, accurate results.",
    items: [
      { label: "EKG Testing",                detail: "Monitor heart rhythm and detect cardiac abnormalities — quick, non-invasive, immediate results" },
      { label: "Blood collection",           detail: "On-site laboratory for comprehensive blood panels" },
      { label: "Urine specimen collection",  detail: "In-house urinalysis and culture services" },
      { label: "In-house ultrasound",        detail: "Diagnostic ultrasound imaging on-site" },
      { label: "Vital scan & screening",     detail: "Full biometric assessment including BMI, BP, and more" },
      { label: "And more…",                  detail: "Additional diagnostic services available — ask our team" },
    ],
  },
  {
    cat: "Chronic Disease",
    icon: "◈",
    desc: "Ongoing management for long-term conditions with personalized treatment plans.",
    items: [
      { label: "High Cholesterol",        detail: "Comprehensive lipid profiles, medication management & diet and lifestyle guidance" },
      { label: "Diabetes care",           detail: "Blood sugar monitoring, medication titration, and lifestyle coaching" },
      { label: "Hypertension management", detail: "Blood pressure control through medication and lifestyle intervention" },
      { label: "Thyroid disorders",       detail: "TSH monitoring, medication management, and specialist coordination" },
      { label: "Medication management",   detail: "Review, adjust, and reconcile all current medications" },
    ],
  },
  {
    cat: "Weight Management & Wellness",
    icon: "⬡",
    desc: "Physician-supervised programs to reach and sustain your health goals.",
    items: [
      { label: "Tirzepatide Subscription", detail: "FDA-approved GLP-1 therapy — monthly subscription, physician supervised, no long-term contracts" },
      { label: "Weight management",        detail: "Personalized medical weight loss with ongoing provider support" },
      { label: "Nutrition consultation",   detail: "Dietary planning tailored to your metabolic and health needs" },
      { label: "Hormone replacement",      detail: "Hormone evaluation and replacement therapy for men and women" },
      { label: "And more…",               detail: "Additional wellness services available — ask our team" },
    ],
  },
  {
    cat: "Pain Management",
    icon: "◉",
    desc: "Targeted interventional relief across a wide range of conditions.",
    items: [
      { label: "Intramuscular injections",      detail: "Targeted IM injections for pain relief and medication delivery" },
      { label: "Intra-articular injections",    detail: "Joint injections to reduce inflammation and restore mobility" },
      { label: "Pain trigger point injections", detail: "Precise injections to release painful muscle knots" },
      { label: "Radiofrequency ablation",       detail: "Minimally invasive nerve ablation for lasting pain relief" },
      { label: "TMJ management",               detail: "Diagnosis and treatment of temporomandibular joint disorders" },
      { label: "And more…",                    detail: "Wide variety of pain management services available" },
    ],
  },
];

const PROVIDERS = [
  { code: "01", init: "BM", name: "Dr. Bernard T.\nMcNamara, MD", role: "Primary Care Physician", bio: "Comprehensive primary care with a focus on continuity, prevention, and long-term wellness." },
  { code: "02", init: "MG", name: "Dr. Marina\nGold, MD",         role: "Internal Medicine",        bio: "Personalized treatment plans, preventive medicine, and compassionate whole-patient care." },
  { code: "03", init: "MK", name: "Mary\nKavukchyan, FNP-C",     role: "Family Nurse Practitioner", bio: "Adult and geriatric care, chronic condition support, and thorough patient education." },
];

// ─── SERVICES ACCORDION ────────────────────────────────────────────────────────
function ServicesAccordion({ T }) {
  const [open, setOpen] = useState(null);

  const toggle = (i) => setOpen(prev => prev === i ? null : i);

  return (
    <div style={{ border: `1px solid ${T.border}`, borderRadius: 20, overflow: "hidden" }}>
      {SERVICES.map((s, i) => {
        const isOpen = open === i;
        return (
          <div key={s.cat} style={{ borderBottom: i < SERVICES.length - 1 ? `1px solid ${T.border}` : "none" }}>

            {/* ── Row header — click to toggle ── */}
            <motion.button
              onClick={() => toggle(i)}
              animate={{ background: isOpen ? T.goldPale : "rgba(0, 0, 0, 0)" }}
              transition={{ duration: 0.2 }}
              style={{
                width: "100%", display: "flex", alignItems: "center",
                justifyContent: "space-between", gap: 20,
                padding: "24px 32px", border: "none", cursor: "pointer",
                textAlign: "left",
              }}>
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <span style={{ fontSize: 18, lineHeight: 1, minWidth: 24 }}>{s.icon}</span>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: isOpen ? T.gold : T.ink, letterSpacing: "0.01em", transition: "color .2s" }}>{s.cat}</div>
                  <div style={{ fontSize: 12, color: T.inkMuted, fontWeight: 300, marginTop: 2 }}>{s.desc}</div>
                </div>
              </div>

              {/* Chevron */}
              <motion.div
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
                  border: `1px solid ${isOpen ? T.gold : T.border}`,
                  display: "grid", placeItems: "center",
                  fontSize: 16, color: isOpen ? T.gold : T.inkMuted,
                  transition: "border-color .2s, color .2s",
                }}>
                +
              </motion.div>
            </motion.button>

            {/* ── Expandable items ── */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  style={{ overflow: "hidden" }}>
                  <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                    borderTop: `1px solid ${T.border}`,
                    margin: "0 32px 0 32px",
                  }}>
                    {s.items.map((item, j) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: j * 0.04, duration: 0.3 }}
                        style={{
                          display: "flex", alignItems: "flex-start", gap: 12,
                          padding: "16px 24px 16px 0",
                          borderBottom: `1px solid ${T.borderSub}`,
                        }}>
                        <span style={{ width: 6, height: 6, borderRadius: "50%", background: T.gold, flexShrink: 0, opacity: 0.9, marginTop: 5 }} />
                        <div>
                          <div style={{ fontSize: 13, color: T.ink, fontWeight: 500, lineHeight: 1.4 }}>{item.label}</div>
                          <div style={{ fontSize: 11, color: T.inkMuted, fontWeight: 300, lineHeight: 1.5, marginTop: 2 }}>{item.detail}</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <div style={{ padding: "16px 32px 24px", display: "flex", justifyContent: "flex-end" }}>
                    <a href="#contact" style={{
                      fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase",
                      color: T.gold, fontWeight: 600, textDecoration: "none",
                      borderBottom: `1px solid ${T.gold}`, paddingBottom: 2,
                    }}>
                      Book now →
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

// ─── HERO SLIDE 1 — Primary Care ──────────────────────────────────────────────
function HeroSlide1({ T, isActive }) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none",
        background: `radial-gradient(ellipse 70% 60% at 65% 40%, ${T.goldPale}, transparent 65%), radial-gradient(ellipse 40% 50% at 5% 85%, ${T.goldPale}88, transparent)` }} />
      <div className="disp" style={{ position: "absolute", right: "-4%", top: "50%", transform: "translateY(-50%)",
        fontSize: "clamp(100px,18vw,240px)", color: T.ink, opacity: 0.03, userSelect: "none", pointerEvents: "none", whiteSpace: "nowrap", letterSpacing: "-0.04em" }}>
        GOLDCARE
      </div>
      <div style={{ position: "absolute", top: 30, right: 44, display: "flex", flexDirection: "column", gap: 6, alignItems: "flex-end" }}>
        {[56, 32, 14].map((w, i) => (
          <motion.div key={i} initial={{ scaleX: 0 }} animate={isActive ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ delay: 0.6 + i * 0.1, duration: 0.5, ease: "easeOut" }}
            style={{ height: 1, width: w, background: T.gold, opacity: [1, 0.45, 0.2][i], transformOrigin: "right" }} />
        ))}
      </div>
      <div style={{ position: "relative", zIndex: 2, maxWidth: 1360, width: "100%", padding: "0 44px", margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, x: -16 }} animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }} transition={{ delay: 0.2, duration: 0.6 }}
          style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 32 }}>
          <div style={{ height: 1, width: 28, background: T.gold }} />
          <span style={{ fontSize: 9, letterSpacing: "0.28em", textTransform: "uppercase", color: T.gold, fontWeight: 600 }}>Comprehensive Primary Care</span>
        </motion.div>
        {["Exceptional", "Care,", "Every Visit."].map((line, i) => (
          <div key={line} style={{ overflow: "hidden" }}>
            <motion.div className="disp hero-title"
              initial={{ y: "105%" }} animate={isActive ? { y: 0 } : { y: "105%" }}
              transition={{ delay: 0.35 + i * 0.12, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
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
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }} transition={{ delay: 0.9, duration: 0.7 }}
          style={{ marginTop: 40 }}>
          <p style={{ fontSize: 14, lineHeight: 1.9, color: T.inkMuted, maxWidth: 480, fontWeight: 400, marginBottom: 36, letterSpacing: "0.01em" }}>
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
    </div>
  );
}

// ─── HERO SLIDE 2 — T-Shape ────────────────────────────────────────────────────
function HeroSlide2({ T, isActive }) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", position: "relative", overflow: "hidden" }}>
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: `linear-gradient(118deg, ${T.goldPale} 0%, ${T.goldPale} 42%, transparent 42%)`,
      }} />
      <motion.div
        initial={{ scaleY: 0 }} animate={isActive ? { scaleY: 1 } : { scaleY: 0 }}
        transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{ position: "absolute", left: 0, top: 0, height: "100%", width: 4, background: `linear-gradient(to bottom, transparent, ${T.gold} 20%, ${T.gold} 80%, transparent)`, transformOrigin: "top" }} />
      <div className="disp" style={{ position: "absolute", right: "3%", bottom: "-5%",
        fontSize: "clamp(180px,28vw,380px)", color: T.gold, opacity: 0.05, userSelect: "none", pointerEvents: "none", letterSpacing: "-0.06em", lineHeight: 1 }}>
        T
      </div>
      <div style={{ position: "relative", zIndex: 2, maxWidth: 1360, width: "100%", padding: "0 44px", margin: "0 auto" }}>
        <div className="tshape-hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center" }}>
          <div>
            <motion.div initial={{ opacity: 0, x: -16 }} animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }} transition={{ delay: 0.2, duration: 0.6 }}
              style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}>
              <div style={{ border: `1px solid ${T.gold}`, borderRadius: 50, padding: "5px 14px", display: "flex", alignItems: "center", gap: 7, background: T.goldPale }}>
                <span style={{ width: 4, height: 4, borderRadius: "50%", background: T.gold, display: "inline-block" }} />
                <span style={{ fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: T.gold, fontWeight: 600 }}>T‑Shape 2 Technology</span>
              </div>
            </motion.div>
            {["Body", "Contouring", "Redefined."].map((line, i) => (
              <div key={line} style={{ overflow: "hidden" }}>
                <motion.div className="disp"
                  initial={{ y: "105%" }} animate={isActive ? { y: 0 } : { y: "105%" }}
                  transition={{ delay: 0.32 + i * 0.11, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  style={{ fontSize: "clamp(44px,6vw,96px)", lineHeight: 1.05, letterSpacing: "-0.03em", color: i === 2 ? T.gold : T.ink, fontStyle: i === 2 ? "italic" : "normal", marginBottom: 2 }}>
                  {line}
                </motion.div>
              </div>
            ))}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }} transition={{ delay: 0.85, duration: 0.7 }}>
              <p style={{ fontSize: 14, lineHeight: 1.9, color: T.inkMuted, maxWidth: 400, fontWeight: 400, marginTop: 28, marginBottom: 32 }}>
                FDA-cleared, non-invasive body sculpting that targets fat, reduces cellulite, and tightens skin — with zero surgery or downtime.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 36 }}>
                {["FDA Approved", "No Surgery", "No Downtime", "All Body Types"].map(tag => (
                  <span key={tag} style={{ fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", color: T.gold, border: `1px solid ${T.gold}`, borderRadius: 50, padding: "5px 14px", fontWeight: 600 }}>{tag}</span>
                ))}
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <motion.a href="/t-shape" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  style={{ background: T.gold, color: "#fff", padding: "15px 38px", borderRadius: 50, fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, textDecoration: "none" }}>
                  Learn More
                </motion.a>
                <motion.a href="#contact" whileHover={{ scale: 1.02 }}
                  style={{ border: `1px solid ${T.border}`, color: T.inkMid, padding: "15px 38px", borderRadius: 50, fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 500, textDecoration: "none", transition: "border-color .2s, color .2s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = T.gold; e.currentTarget.style.color = T.gold; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.inkMid; }}>
                  Book Session
                </motion.a>
              </div>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, x: 32 }} animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: 32 }} transition={{ delay: 0.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
            <div style={{ position: "relative" }}>
              <div style={{ position: "absolute", inset: -20, background: `radial-gradient(ellipse at 50% 50%, ${T.gold}28, transparent 70%)`, pointerEvents: "none" }} />
              <div style={{ border: `1px solid ${T.gold}`, borderRadius: 28, overflow: "hidden", boxShadow: `0 24px 64px ${T.gold}22` }}>
                <div style={{ position: "relative" }}>
                  <Image
                    src="/image.png"
                    alt="T-Shape 2 body contouring machine"
                    width={1200}
                    height={520}
                    sizes="(max-width: 860px) 100vw, 50vw"
                    style={{ width: "100%", height: 520, objectFit: "cover", objectPosition: "center top", display: "block" }}
                  />
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 100, background: `linear-gradient(to top, ${T.gold}22, transparent)`, pointerEvents: "none" }} />
                  <div style={{ position: "absolute", top: 18, right: 18, background: T.gold, borderRadius: 50, padding: "7px 16px", fontSize: 8, letterSpacing: "0.22em", textTransform: "uppercase", color: "#fff", fontWeight: 700 }}>
                    Non-Invasive
                  </div>
                  <div style={{ position: "absolute", bottom: 20, left: 20, display: "flex", flexDirection: "column", gap: 4 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#fff", letterSpacing: "0.01em" }}>T‑Shape 2 Body Contouring</div>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {["FDA Cleared", "No Surgery", "No Downtime"].map(tag => (
                        <span key={tag} style={{ fontSize: 9, letterSpacing: "0.16em", textTransform: "uppercase", color: T.gold, border: `1px solid ${T.gold}88`, borderRadius: 50, padding: "3px 10px", fontWeight: 600, background: "rgba(0,0,0,0.4)" }}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// ─── HERO CAROUSEL ─────────────────────────────────────────────────────────────
const AUTO_MS = 7000;

function HeroCarousel({ T }) {
  const [slide, setSlide] = useState(0);
  const [dir, setDir] = useState(1);
  const timerRef = useRef(null);
  const TOTAL = 2;

  const startTimer = useCallback(() => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setDir(1);
      setSlide(s => (s + 1) % TOTAL);
    }, AUTO_MS);
  }, []);

  useEffect(() => { startTimer(); return () => clearInterval(timerRef.current); }, [startTimer]);

  const goTo = (i) => { setDir(i > slide ? 1 : -1); setSlide(i); startTimer(); };

  const variants = {
    enter: (d) => ({ x: d > 0 ? "5%" : "-5%", opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d) => ({ x: d > 0 ? "-5%" : "5%", opacity: 0 }),
  };

  return (
    <section style={{ minHeight: "100svh", position: "relative", display: "flex", alignItems: "center", overflow: "hidden", paddingTop: 66 }}>
      <AnimatePresence custom={dir} mode="wait">
        <motion.div key={slide} custom={dir}
          variants={variants} initial="enter" animate="center" exit="exit"
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center" }}>
          {slide === 0 ? <HeroSlide1 T={T} isActive={true} /> : <HeroSlide2 T={T} isActive={true} />}
        </motion.div>
      </AnimatePresence>
      <div style={{ position: "absolute", bottom: 52, left: 44, display: "flex", alignItems: "center", gap: 12, zIndex: 10 }}>
        <div style={{ width: 1, height: 32, background: `linear-gradient(to bottom, transparent, ${T.gold}, transparent)` }} />
        <span style={{ fontSize: 9, letterSpacing: "0.26em", textTransform: "uppercase", color: T.inkMuted }}>Glendale, CA · Adults & Seniors</span>
      </div>
      <div style={{ position: "absolute", bottom: 58, left: "50%", transform: "translateX(-50%)", display: "flex", alignItems: "center", gap: 10, zIndex: 10 }}>
        {Array.from({ length: TOTAL }).map((_, i) => (
          <motion.button key={i} onClick={() => goTo(i)}
            animate={{ width: i === slide ? 28 : 8, background: i === slide ? T.gold : T.border, opacity: i === slide ? 1 : 0.5 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ height: 8, borderRadius: 50, border: "none", cursor: "pointer", padding: 0, outline: "none" }}
            aria-label={`Go to slide ${i + 1}`} />
        ))}
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: T.borderSub, zIndex: 10 }}>
        <motion.div key={slide} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
          transition={{ duration: AUTO_MS / 1000, ease: "linear" }}
          style={{ height: "100%", background: T.gold, transformOrigin: "left", opacity: 0.55 }} />
      </div>
    </section>
  );
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function GoldCare() {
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
          .tshape-hero-grid{grid-template-columns:1fr!important;gap:40px!important}
          .srv-dropdown-rail{grid-template-columns:1fr 1fr!important}
          .srv-dropdown-body{grid-template-columns:1fr!important}
        }
        @media(max-width:520px){
          .prov-grid{grid-template-columns:1fr!important}
          .stat-row{flex-direction:column!important;gap:20px!important}
          .hero-btns{flex-direction:column!important}
          .hero-btns a{text-align:center!important}
          .srv-dropdown-rail{grid-template-columns:1fr 1fr!important}
        }
      `}</style>

      {/* ── NAV ─────────────────────────────────────────── */}
      <GoldCareNav
        theme={theme}
        onToggleTheme={() => setTheme(t => t === "light" ? "dark" : "light")}
        navLinks={HOME_NAV}
        logoSubtitle="Golden State Medical"
      />

      {/* ── HERO CAROUSEL ───────────────────────────────── */}
      <HeroCarousel T={T} />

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

      {/* ── SERVICES — mega dropdown panel ──────────────── */}
      <section id="services">
        <motion.div animate={{ background: T.surface }} transition={{ duration: 0.4 }}>
          <div className="pad" style={{ padding: "120px 44px", maxWidth: 1360, margin: "0 auto" }}>
            <In>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                <div style={{ height: 1, width: 28, background: T.gold }} />
                <span style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: T.gold, fontWeight: 500 }}>Services</span>
              </div>
              <h2 className="disp" style={{ fontSize: "clamp(34px,4vw,58px)", fontWeight: 400, lineHeight: 1.12, color: T.ink, marginBottom: 8, maxWidth: 560 }}>
                Prevention, wellness &amp; <em style={{ color: T.gold }}>everyday medical support.</em>
              </h2>
              <p style={{ fontSize: 14, lineHeight: 1.8, color: T.inkMuted, marginBottom: 40, fontWeight: 300 }}>
                From routine checkups to chronic condition management — everything under one roof.
              </p>
            </In>

            {/* Accordion */}
            <ServicesAccordion T={T} />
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
                    { l: "Phone",   v: "(818) 332-2233",                                    h: "tel:8183322233" },
                    { l: "Fax",     v: "(818) 484-5422",                                    h: null },
                    { l: "Email",   v: "kbgoldcaregs@gmail.com",                            h: "mailto:kbgoldcaregs@gmail.com" },
                    { l: "Address", v: "800 S Central Ave, Suite 308\nGlendale, CA 91204",  h: null },
                    { l: "Hours",   v: "Monday – Friday, 9:00 AM – 5:00 PM",                h: null },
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
                      onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.inkMid; }}>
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
      <GoldCareFooter
        theme={theme}
        navLinks={HOME_NAV}
        tagline="Gold Care ✦ Golden State Medical"
      />
    </motion.div>
  );
}
