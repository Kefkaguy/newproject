"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { GoldCareNav, GoldCareFooter, THEMES, useTheme } from "./GoldCareHeaderFooter";

// â”€â”€â”€ UTIL â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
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

// â”€â”€â”€ DATA â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const HOME_NAV = ["About", "Services", "Providers", "Contact"];

// SERVICES - sourced from elevatehealthgroup.com
const SERVICES = [
  {
    cat: "Primary Care",
    icon: "PC",
    desc: "Comprehensive annual checkups, urgent visits, and preventive care for adults and seniors.",
    items: [
      { label: "Adult Physical Exam",     detail: "Complete health assessments, vital signs evaluation & preventive screenings" },
      { label: "Adult Urgent Care",       detail: "Immediate care for non-emergency medical issues with minimal wait times" },
      { label: "Annual physicals",        detail: "Routine wellness exams to keep you ahead of your health" },
      { label: "Well-woman exams",        detail: "Comprehensive gynecological wellness and preventive screenings" },
      { label: "Cancer Screening",        detail: "Galleri multi-cancer early detection that screens 50+ cancer types with one blood test" },
      { label: "COVID-19 Testing",        detail: "PCR, rapid & antibody testing with fast turnaround and travel documentation" },
      { label: "Senior primary care",     detail: "Medicare wellness visits and attentive geriatric support" },
      { label: "Preventive screenings",   detail: "Age-appropriate screenings to catch issues before they escalate" },
      { label: "Referral to specialists", detail: "Coordinated specialist referrals when needed" },
    ],
  },
  {
    cat: "Diagnostics & Testing",
    icon: "DX",
    desc: "In-house lab, imaging, and cardiac testing for fast, accurate results.",
    items: [
      { label: "EKG Testing",                detail: "Monitor heart rhythm and detect cardiac abnormalities with quick, non-invasive testing" },
      { label: "Blood collection",           detail: "On-site laboratory for comprehensive blood panels" },
      { label: "Urine specimen collection",  detail: "In-house urinalysis and culture services" },
      { label: "In-house ultrasound",        detail: "Diagnostic ultrasound imaging on-site" },
      { label: "Vital scan & screening",     detail: "Full biometric assessment including BMI, BP, and more" },
      { label: "And more",                  detail: "Additional diagnostic services are available" },
    ],
  },
  {
    cat: "Chronic Disease",
    icon: "CD",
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
    icon: "WM",
    desc: "Physician-supervised programs to reach and sustain your health goals.",
    items: [
      { label: "Tirzepatide Subscription", detail: "FDA-approved GLP-1 therapy with physician supervision and no long-term contracts" },
      { label: "Weight management",        detail: "Personalized medical weight loss with ongoing provider support" },
      { label: "Nutrition consultation",   detail: "Dietary planning tailored to your metabolic and health needs" },
      { label: "Hormone replacement",      detail: "Hormone evaluation and replacement therapy for men and women" },
      { label: "And more",               detail: "Additional wellness services are available" },
    ],
  },
  {
    cat: "Pain Management",
    icon: "PM",
    desc: "Targeted interventional relief across a wide range of conditions.",
    items: [
      { label: "Intramuscular injections",      detail: "Targeted IM injections for pain relief and medication delivery" },
      { label: "Intra-articular injections",    detail: "Joint injections to reduce inflammation and restore mobility" },
      { label: "Pain trigger point injections", detail: "Precise injections to release painful muscle knots" },
      { label: "Radiofrequency ablation",       detail: "Minimally invasive nerve ablation for lasting pain relief" },
      { label: "TMJ management",               detail: "Diagnosis and treatment of temporomandibular joint disorders" },
      { label: "And more",                    detail: "A wide variety of pain management services are available" },
    ],
  },
];

const PROVIDERS = [
  { code: "01", init: "BM", name: "Dr. Bernard T.\nMcNamara, MD", role: "Primary Care Physician", bio: "Comprehensive primary care with a focus on continuity, prevention, and long-term wellness." },
  { code: "02", init: "MG", name: "Dr. Marina\nGold, MD",         role: "Internal Medicine",        bio: "Personalized treatment plans, preventive medicine, and compassionate whole-patient care." },
  { code: "03", init: "MK", name: "Mary\nKavukchyan, FNP-C",     role: "Family Nurse Practitioner", bio: "Adult and geriatric care, chronic condition support, and thorough patient education." },
];

// â”€â”€â”€ SERVICES ACCORDION â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function ServicesAccordion({ T }) {
  const [open, setOpen] = useState(null);

  const toggle = (i) => setOpen(prev => prev === i ? null : i);

  return (
    <div style={{ border: `1px solid ${T.border}`, borderRadius: 20, overflow: "hidden" }}>
      {SERVICES.map((s, i) => {
        const isOpen = open === i;
        return (
          <div key={s.cat} style={{ borderBottom: i < SERVICES.length - 1 ? `1px solid ${T.border}` : "none" }}>

            {/* â”€â”€ Row header â€” click to toggle â”€â”€ */}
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
                  <div style={{ fontSize: 14, color: T.inkMuted, fontWeight: 500, marginTop: 4, lineHeight: 1.6 }}>{s.desc}</div>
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

            {/* â”€â”€ Expandable items â”€â”€ */}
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
                          <div style={{ fontSize: 15, color: T.ink, fontWeight: 700, lineHeight: 1.45 }}>{item.label}</div>
                          <div style={{ fontSize: 13, color: T.inkMuted, fontWeight: 500, lineHeight: 1.65, marginTop: 4 }}>{item.detail}</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <div style={{ padding: "16px 32px 24px", display: "flex", justifyContent: "flex-end" }}>
                    <a href="#contact" style={{
                      fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase",
                      color: T.gold, fontWeight: 700, textDecoration: "none",
                      borderBottom: `1px solid ${T.gold}`, paddingBottom: 2,
                    }}>
                      Book now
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
        minHeight: 580,
        height: "100%",
      }}
    >
      <div style={{ position: "relative", height: 300, overflow: "hidden", background: "#000" }}>
        {media}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.55), rgba(0,0,0,0.1) 50%, transparent)" }} />
        <div style={{ position: "absolute", left: 26, right: 26, bottom: 24 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, borderRadius: 999, border: `1px solid ${T.gold}88`, background: "rgba(12,10,8,0.45)", color: "#fff", padding: "7px 14px", fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700 }}>
            {eyebrow}
          </div>
        </div>
      </div>
      <div style={{ padding: "30px 28px 32px", display: "flex", flexDirection: "column", flex: 1 }}>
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

function HeroSplit({ T }) {
  return (
    <section style={{ position: "relative", overflow: "hidden", paddingTop: 110, paddingBottom: 48, borderBottom: `1px solid ${T.border}` }}>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: `radial-gradient(ellipse 55% 45% at 10% 18%, ${T.goldPale}, transparent 70%), radial-gradient(ellipse 50% 40% at 85% 10%, ${T.goldPale}88, transparent 75%)` }} />
      <div style={{ maxWidth: 1360, margin: "0 auto", padding: "0 44px", position: "relative", zIndex: 1 }}>
        <In>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
            <div style={{ height: 1, width: 28, background: T.gold }} />
            <span style={{ fontSize: 10, letterSpacing: "0.24em", textTransform: "uppercase", color: T.gold, fontWeight: 700 }}>Choose your experience</span>
          </div>
        </In>
        <In d={0.06}>
          <h1 className="disp hero-title" style={{ fontSize: "clamp(42px,7vw,92px)", lineHeight: 0.98, color: T.ink, fontWeight: 400, maxWidth: 980 }}>
            Gold Care and
            <br />
            <em style={{ color: T.gold }}>T-Shape 2</em>
          </h1>
        </In>
        <In d={0.12}>
          <p style={{ marginTop: 22, maxWidth: 720, fontSize: 15, lineHeight: 1.9, color: T.inkMuted, fontWeight: 400 }}>
            Start with primary care or jump straight into body contouring. The homepage now opens with two main boxes so it is obvious where to go next.
          </p>
        </In>
        <div className="hero-split-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 22, marginTop: 40 }}>
          <In d={0.16}>
            <HeroChoiceCard
              T={T}
              eyebrow="Primary Care"
              title="Gold Care"
              accent="Golden State Medical"
              description="Comprehensive care for adults and seniors with preventive visits, chronic disease management, diagnostics, and continuity you can rely on."
              points={["Glendale, CA", "Adults & Seniors", "Same office"]}
              primary="Enter Gold Care"
              secondary={{ href: "#services", label: "View Services" }}
              href="#about"
              media={
                <div style={{ width: "100%", height: "100%", background: `linear-gradient(135deg, ${T.ink} 0%, ${T.inkMid} 42%, ${T.gold} 140%)`, display: "flex", alignItems: "flex-end", padding: 28 }}>
                  <div style={{ color: "#fff" }}>
                    <div style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", opacity: 0.76 }}>Gold Care</div>
                    <div className="disp" style={{ fontSize: "clamp(34px,5vw,58px)", lineHeight: 0.98, marginTop: 10 }}>Whole-person care.</div>
                  </div>
                </div>
              }
            />
          </In>
          <In d={0.22}>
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
              media={<video src="/T-Shape-Ad-Video.mp4" playsInline muted autoPlay loop preload="metadata" poster="/image.png" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />}
            />
          </In>
        </div>
      </div>
    </section>
  );
}

function GoldCareHero({ T }) {
  return (
    <section style={{ minHeight: "100svh", position: "relative", display: "flex", alignItems: "center", overflow: "hidden", paddingTop: 66 }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: `radial-gradient(ellipse 70% 60% at 70% 35%, ${T.goldPale}, transparent 65%), radial-gradient(ellipse 40% 50% at 0% 90%, ${T.goldPale}88, transparent)`,
        }}
      />

      <div
        className="disp"
        style={{
          position: "absolute",
          right: "-3%",
          top: "50%",
          transform: "translateY(-50%)",
          fontSize: "clamp(80px,16vw,200px)",
          color: T.ink,
          opacity: 0.03,
          userSelect: "none",
          pointerEvents: "none",
          whiteSpace: "nowrap",
        }}
      >
        GOLD CARE
      </div>

      <div style={{ position: "absolute", top: 110, right: 44, display: "flex", flexDirection: "column", gap: 5, alignItems: "flex-end" }}>
        {[72, 44, 22].map((w, i) => (
          <motion.div
            key={i}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1 + i * 0.1, duration: 0.5, ease: "easeOut" }}
            style={{ height: 1, width: w, background: T.gold, opacity: [1, 0.5, 0.25][i], transformOrigin: "right" }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        style={{ position: "absolute", bottom: 40, left: 44, display: "flex", alignItems: "center", gap: 10 }}
      >
        <div style={{ width: 1, height: 36, background: T.gold }} />
        <span style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: T.inkMuted }}>Gold Care - Glendale, CA</span>
      </motion.div>

      <motion.div style={{ position: "relative", zIndex: 2, maxWidth: 1360, width: "100%", padding: "80px 44px 60px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}
        >
          <div style={{ height: 1, width: 32, background: T.gold }} />
          <span style={{ fontSize: 10, letterSpacing: "0.24em", textTransform: "uppercase", color: T.gold, fontWeight: 500 }}>Comprehensive Primary Care</span>
        </motion.div>

        {["Gold Care", "Primary", "Medicine."].map((line, i) => (
          <div key={line} style={{ overflow: "hidden" }}>
            <motion.div
              className="disp hero-title"
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.35 + i * 0.12, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontSize: "clamp(52px,8vw,118px)",
                lineHeight: 1.02,
                letterSpacing: "-0.02em",
                color: i === 1 ? T.gold : T.ink,
                fontStyle: i === 1 ? "italic" : "normal",
              }}
            >
              {line}
            </motion.div>
          </div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.7 }}
          style={{ marginTop: 44, display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 28 }}
        >
          <p style={{ fontSize: 17, lineHeight: 1.85, color: T.inkMuted, maxWidth: 460, fontWeight: 500 }}>
            Accessible, compassionate primary care for adults and seniors with preventive visits, chronic disease management, diagnostics, and thoughtful follow-up.
          </p>

          <div className="hero-btns" style={{ display: "flex", gap: 12, flexShrink: 0, flexWrap: "wrap" }}>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              style={{ background: T.gold, color: "#fff", padding: "14px 34px", borderRadius: 50, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 700 }}
            >
              Book Visit
            </motion.a>
            <motion.a
              href="#services"
              style={{ border: `1px solid ${T.border}`, color: T.inkMid, padding: "14px 34px", borderRadius: 50, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 500 }}
            >
              View Services
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.7 }}
          style={{ marginTop: 64, display: "flex", gap: 48, flexWrap: "wrap" }}
          className="stat-row"
        >
          {[
            ["Adults", "Primary Care"],
            ["Seniors", "Wellness Support"],
            ["In-House", "Diagnostics"],
            ["Same Day", "Urgent Visits"],
          ].map(([n, l]) => (
            <div key={l}>
              <div className="disp" style={{ fontSize: 32, color: T.gold, lineHeight: 1 }}>{n}</div>
              <div style={{ fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: T.inkMuted, marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

// â”€â”€â”€ MAIN â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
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
          .hero-split-grid{grid-template-columns:1fr!important}
        }
        @media(max-width:520px){
          .prov-grid{grid-template-columns:1fr!important}
          .stat-row{flex-direction:column!important;gap:20px!important}
          .hero-btns{flex-direction:column!important}
          .hero-btns a{text-align:center!important}
        }
      `}</style>

      {/* â”€â”€ NAV â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <GoldCareNav
        theme={theme}
        onToggleTheme={() => setTheme(t => t === "light" ? "dark" : "light")}
        navLinks={HOME_NAV}
        logoSubtitle="Golden State Medical"
      />

      <GoldCareHero T={T} />

      {/* â”€â”€ ABOUT â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section id="about">
        <motion.div animate={{ background: T.bgAlt }} transition={{ duration: 0.4 }}
          style={{ borderTop: `1px solid ${T.border}`, borderBottom: `1px solid ${T.border}` }}>
          <div className="pad" style={{ padding: "120px 44px", maxWidth: 1360, margin: "0 auto" }}>
            <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 0 }}>
              <In x={-16} y={0} d={0.05}>
                <div style={{ paddingTop: 6, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8 }}>
                  <div style={{ width: 1, height: 44, background: T.gold }} />
                  <div style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: T.gold, writingMode: "vertical-rl", transform: "rotate(180deg)", fontWeight: 700 }}>About the Practice</div>
                </div>
              </In>
              <div>
                <In>
                  <h2 className="disp" style={{ fontSize: "clamp(36px,4.2vw,62px)", fontWeight: 400, lineHeight: 1.12, color: T.ink, maxWidth: 660 }}>
                    A clinic built around the whole <em style={{ color: T.gold }}>person,</em> not just the diagnosis.
                  </h2>
                </In>
                <In d={0.12}>
                  <p style={{ marginTop: 28, fontSize: 18, lineHeight: 1.9, color: T.inkMuted, maxWidth: 600, fontWeight: 500 }}>
                    At Gold Care Golden State Medical, our mission is to provide accessible, compassionate, and comprehensive primary care that supports long-term health. We focus on preventive medicine, thoughtful follow-up, and individualized plans, not templates.
                  </p>
                </In>
                <div style={{ marginTop: 56 }}>
                  {[
                    ["01","Personalized Care","Time to understand your history, concerns, and long-term goals at every appointment."],
                    ["02","Preventive Focus","Early detection and proactive follow-up to support better outcomes before problems arise."],
                    ["03","Senior Care","Medicare wellness, medication review, and attentive geriatric support."],
                    ["04","Chronic Disease","Ongoing management for diabetes, hypertension, thyroid conditions, and more."],
                  ].map(([n, title, text], i) => (
                    <In key={n} d={i * 0.08}>
                      <motion.div whileHover={{ x: 6 }} transition={{ duration: 0.2 }}
                        style={{ display: "flex", gap: 36, padding: "24px 0", borderTop: `1px solid ${T.borderSub}`, alignItems: "flex-start" }}>
                        <span className="disp" style={{ fontSize: 15, color: T.gold, minWidth: 28, paddingTop: 2 }}>{n}</span>
                        <div>
                          <div style={{ fontSize: 15, fontWeight: 600, color: T.ink, marginBottom: 5 }}>{title}</div>
                          <div style={{ fontSize: 15, color: T.inkMuted, lineHeight: 1.8, fontWeight: 500 }}>{text}</div>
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

      {/* â”€â”€ SERVICES â€” mega dropdown panel â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section id="services">
        <motion.div animate={{ background: T.surface }} transition={{ duration: 0.4 }}>
          <div className="pad" style={{ padding: "120px 44px", maxWidth: 1360, margin: "0 auto" }}>
            <In>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                <div style={{ height: 1, width: 28, background: T.gold }} />
                <span style={{ fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", color: T.gold, fontWeight: 700 }}>Services</span>
              </div>
              <h2 className="disp" style={{ fontSize: "clamp(34px,4vw,58px)", fontWeight: 400, lineHeight: 1.12, color: T.ink, marginBottom: 8, maxWidth: 560 }}>
                Prevention, wellness and <em style={{ color: T.gold }}>everyday medical support.</em>
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: T.inkMuted, marginBottom: 40, fontWeight: 500 }}>
                From routine checkups to chronic condition management, everything under one roof.
              </p>
            </In>

            {/* Accordion */}
            <ServicesAccordion T={T} />
          </div>
        </motion.div>
      </section>

      {/* â”€â”€ PROVIDERS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section id="providers">
        <motion.div animate={{ background: T.bgAlt, borderColor: T.border }}
          style={{ borderTop: `1px solid`, borderBottom: `1px solid` }} transition={{ duration: 0.4 }}>
          <div className="pad" style={{ padding: "120px 44px", maxWidth: 1360, margin: "0 auto" }}>
            <In>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                <div style={{ height: 1, width: 28, background: T.gold }} />
                <span style={{ fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", color: T.gold, fontWeight: 700 }}>Our Providers</span>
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
                    <p style={{ fontSize: 15, lineHeight: 1.8, color: T.inkMuted, fontWeight: 500, flex: 1 }}>{p.bio}</p>
                  </motion.div>
                </In>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* â”€â”€ CONTACT â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section id="contact">
        <motion.div animate={{ background: T.surface }} transition={{ duration: 0.4 }} style={{ position: "relative", overflow: "hidden" }}>
          <div className="disp" style={{ position: "absolute", bottom: -10, right: -30, fontSize: "clamp(70px,12vw,160px)", color: T.ink, opacity: 0.03, userSelect: "none", pointerEvents: "none", whiteSpace: "nowrap" }}>CONTACT</div>
          <div className="pad" style={{ padding: "120px 44px", maxWidth: 1360, margin: "0 auto", position: "relative", zIndex: 1 }}>
            <In>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                <div style={{ height: 1, width: 28, background: T.gold }} />
                <span style={{ fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", color: T.gold, fontWeight: 700 }}>Contact</span>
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
                    { l: "Email",   v: "goldcaregs@gmail.com",                               h: "mailto:goldcaregs@gmail.com" },
                    { l: "Address", v: "800 S Central Ave, Suite 308\nGlendale, CA 91204",  h: null },
                    { l: "Hours",   v: "Monday - Friday, 9:00 AM - 5:00 PM",                  h: null },
                  ].map(({ l, v, h }) => (
                    <div key={l} style={{ display: "flex", gap: 28, padding: "20px 0", borderBottom: `1px solid ${T.borderSub}`, alignItems: "flex-start" }}>
                      <div style={{ fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: T.gold, minWidth: 56, paddingTop: 3, fontWeight: 600 }}>{l}</div>
                      {h
                        ? <motion.a href={h} whileHover={{ color: T.goldHov }}
                            style={{ fontSize: 17, color: T.ink, fontWeight: 500, lineHeight: 1.65, whiteSpace: "pre-line", transition: "color .2s" }} className="disp">{v}</motion.a>
                        : <div className="disp" style={{ fontSize: 17, color: T.ink, fontWeight: 500, lineHeight: 1.65, whiteSpace: "pre-line" }}>{v}</div>
                      }
                    </div>
                  ))}
                </div>
              </In>
              <In d={0.2}>
                <motion.div animate={{ background: T.bgCard, borderColor: T.gold }}
                  style={{ border: `1px solid`, borderRadius: 26, padding: "48px 44px", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: 380 }}>
                  <div>
                    <div style={{ width: 42, height: 42, borderRadius: 12, background: T.gold, display: "grid", placeItems: "center", marginBottom: 22, fontSize: 14, color: "#fff", fontWeight: 700 }}>GC</div>
                    <h3 className="disp" style={{ fontSize: 28, fontWeight: 400, color: T.ink, lineHeight: 1.2, marginBottom: 14 }}>
                      Ready to book an <em style={{ color: T.gold }}>appointment?</em>
                    </h3>
                    <p style={{ fontSize: 16, lineHeight: 1.8, color: T.inkMuted, fontWeight: 500 }}>
                      Call our office or send us an email to schedule your visit.
                    </p>
                  </div>
                  <div style={{ marginTop: 36, display: "flex", flexDirection: "column", gap: 10 }}>
                    <motion.a href="tel:8183322233" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                      style={{ background: T.gold, color: "#fff", padding: "15px", borderRadius: 50, fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 700, textAlign: "center" }}>
                      Call (818) 332-2233
                    </motion.a>
                    <motion.a href="mailto:goldcaregs@gmail.com"
                      style={{ border: `1px solid ${T.border}`, color: T.inkMuted, padding: "15px", borderRadius: 50, fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 700, textAlign: "center", transition: "all .2s" }}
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

      {/* â”€â”€ FOOTER â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <GoldCareFooter
        theme={theme}
        navLinks={HOME_NAV}
        tagline="Gold Care - Golden State Medical"
      />
    </motion.div>
  );
}

