import React, { useEffect, useState, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MoodBackground from "../components/MoodBackground";
import HeroIllustration from "../components/HeroIllustration";
import Hero3D from "../components/Hero3D";
import ShimmerButton from "../components/effects/ShimmerButton";
import BorderBeam from "../components/effects/BorderBeam";
import Marquee from "../components/effects/Marquee";
import NumberTicker from "../components/effects/NumberTicker";

const features = [
  {
    icon: "streamline-plump:radar-color",
    title: "THREAT RADAR",
    desc: "Real-time threat detection across every attack surface. AI scans 24/7 so you don't have to.",
  },
  {
    icon: "streamline-plump:lock-color",
    title: "ENCRYPTED VAULT",
    desc: "Military-grade encryption for credentials, API keys, and secrets. Zero-knowledge architecture.",
  },
  {
    icon: "streamline-plump:lightning-color",
    title: "BREACH ALERT",
    desc: "Instant breach notifications with AI-powered remediation steps. Know before the damage hits.",
  },
  {
    icon: "streamline-plump:castle-color",
    title: "ACCESS FORTRESS",
    desc: "Identity and access management on autopilot. Every door locked, every entry logged.",
  },
  {
    icon: "streamline-plump:check-list-color",
    title: "COMPLIANCE GRID",
    desc: "SOC2, GDPR, HIPAA, PCI — tracked and scored automatically. Audit-ready in seconds.",
  },
  {
    icon: "streamline-plump:robot-color",
    title: "AI INTELLIGENCE",
    desc: "Claude-powered threat analysis and security insights. Your AI security analyst, always on.",
  },
];

const logos = [
  { name: "TechCrunch", icon: "simple-icons:techcrunch" },
  { name: "Wired", icon: "simple-icons:wired" },
  { name: "Forbes", icon: "simple-icons:forbes" },
  { name: "ProductHunt", icon: "simple-icons:producthunt" },
  { name: "YCombinator", icon: "simple-icons:ycombinator" },
  { name: "Verge", icon: "simple-icons:theverge" },
  { name: "Hacker News", icon: "simple-icons:hackernews" },
];

const stickerChips = [
  { label: "✦ JUST SHIPPED", glow: true },
  { label: "v2.0 LIVE", glow: false },
  { label: "🏆 #1 ON PRODUCT HUNT", glow: true },
  { label: "BACKED BY Y COMBINATOR", glow: false },
  { label: "SOC2 CERTIFIED", glow: true },
];

const steps = [
  { num: "01", title: "DEPLOY", desc: "One-click install. No agents, no hardware, no headaches. 3 minutes flat." },
  { num: "02", title: "DETECT", desc: "AI scans your entire surface — endpoints, cloud, network, identities — nonstop." },
  { num: "03", title: "DEFEND", desc: "Threats get auto-investigated and remediated. You just watch the dashboard." },
];

const stats = [
  { value: 12847, label: "THREATS BLOCKED", suffix: "+" },
  { value: 99, label: "UPTIME", suffix: ".9%" },
  { value: 340, label: "SMBS PROTECTED", suffix: "+" },
  { value: 3, label: "MIN DEPLOY TIME", suffix: " min" },
];

const pricingPlans = [
  {
    name: "STARTER",
    price: 49,
    desc: "For small crews just getting started.",
    features: ["Up to 25 endpoints", "Threat Radar", "Breach Alert", "Email support", "Weekly reports"],
    cta: "COP THIS",
    popular: false,
  },
  {
    name: "PRO",
    price: 149,
    desc: "The grail. Everything you need.",
    features: ["Up to 200 endpoints", "All 5 modules", "AI threat analysis", "Priority support", "Real-time dashboard", "Compliance Grid"],
    cta: "GET THE GRAIL",
    popular: true,
  },
  {
    name: "ELITE",
    price: 399,
    desc: "For crews who don't play around.",
    features: ["Unlimited endpoints", "All Pro features", "Custom policies", "Dedicated CSM", "SLA guarantee", "API access"],
    cta: "GO ELITE",
    popular: false,
  },
];

const testimonials = [
  {
    name: "Alex Chen",
    role: "CTO, NovaTech",
    quote: "We went from zero security coverage to fully protected in one afternoon. ShieldBox is the real deal — no cap.",
  },
  {
    name: "Maria Santos",
    role: "Founder, CloudPeak",
    quote: "The AI caught a credential stuffing attack at 3 AM while we slept. Remediated automatically. Absolute grail.",
  },
  {
    name: "Jordan Park",
    role: "Head of Ops, DataFlow",
    quote: "Compliance was a nightmare. ShieldBox got us SOC2 ready in two weeks. Our auditor couldn't believe it.",
  },
];

const faqs = [
  { q: "HOW FAST CAN I DEPLOY?", a: "3 minutes. No agents to install, no hardware to configure. Connect your infrastructure and ShieldBox handles the rest." },
  { q: "DO I NEED A SECURITY TEAM?", a: "No. ShieldBox is built for companies without dedicated security staff. The AI handles detection, investigation, and remediation autonomously." },
  { q: "WHAT COMPLIANCE FRAMEWORKS DO YOU COVER?", a: "SOC2, GDPR, HIPAA, PCI-DSS, ISO 27001, and NIST. Each framework is tracked with automated evidence collection and gap analysis." },
  { q: "IS MY DATA ENCRYPTED?", a: "Everything in the vault uses AES-256 encryption with zero-knowledge architecture. We literally cannot see your secrets." },
  { q: "CAN I CANCEL ANYTIME?", a: "Yes. No contracts, no lock-in. Cancel with one click. Your data gets exported and securely wiped." },
];

function useScrollReveal() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, isVisible];
}

function ScrollReveal({ children, className = "" }) {
  const [ref, isVisible] = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    >
      {children}
    </div>
  );
}

function AnimatedStat({ value, suffix, label }) {
  const [ref, isVisible] = useScrollReveal();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const duration = 2000;
    const step = Math.max(1, Math.floor(value / (duration / 16)));
    const interval = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(interval);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(interval);
  }, [isVisible, value]);

  return (
    <div ref={ref} className="card text-center p-6">
      <div className="count-up text-gradient text-4xl md:text-5xl font-bold mb-2" style={{ fontVariantNumeric: "tabular-nums", fontFamily: "Space Grotesk, sans-serif" }}>
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-white/60 text-sm tracking-widest">{label}</div>
    </div>
  );
}

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    const handleMove = (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const angle = Math.atan2(e.clientY - cy, e.clientX - cx) * (180 / Math.PI);
      document.documentElement.style.setProperty("--holo-angle", `${angle}deg`);
    };
    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return (
    <div className="min-h-screen bg-[#0c0c14] text-white" style={{ fontFamily: "Inter, sans-serif" }}>
      <Navbar />

      {/* HERO */}
      <section className="aurora-bg noise relative overflow-hidden min-h-[90vh] flex items-center justify-center">
        <MoodBackground />
        <div className="absolute inset-0 -z-10 pointer-events-none opacity-90">
          <Hero3D />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 pt-28 pb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="pill pulse-glow inline-flex items-center gap-2 mb-6 text-sm">
              <Icon icon="streamline-plump:sparkle-color" className="w-4 h-4" />
              DROP №4 — LIVE NOW
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-gradient text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            CYBER{" "}
            <span data-text="DEFENSE" className="holo-shift">DEFENSE</span>
            <br />
            ON AUTOPILOT
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10"
          >
            AI-driven protection for your entire stack. Deploys in 3 minutes.
            No security staff required. Limited early-access slots remaining.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <Link to="/register">
              <button className="btn-primary magnetic pulse-glow text-lg px-8 py-4">
                START FREE TRIAL
              </button>
            </Link>
            <Link to="/demo">
              <button className="btn-secondary text-lg px-8 py-4">
                WATCH DEMO
              </button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
          >
            <HeroIllustration className="w-full max-w-2xl mx-auto rounded-2xl shadow-2xl" />
          </motion.div>
        </div>
      </section>

      {/* STICKER CHIPS MARQUEE */}
      <ScrollReveal>
        <section className="aurora-bg noise relative overflow-hidden py-6">
          <Marquee>
            {stickerChips.map((chip, i) => (
              <span key={i} className={`pill mx-3 ${chip.glow ? "pulse-glow" : ""}`}>
                {chip.label}
              </span>
            ))}
          </Marquee>
        </section>
      </ScrollReveal>

      {/* LOGOS */}
      <ScrollReveal>
        <section className="aurora-bg noise relative overflow-hidden py-16">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <p className="text-white/40 text-sm tracking-widest mb-8">FEATURED IN</p>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
              {logos.map((logo) => (
                <Icon key={logo.name} icon={logo.icon} className="w-8 h-8 text-white/30 hover:text-white/70 transition-colors" />
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* FEATURES */}
      <section className="aurora-bg noise relative overflow-hidden py-24">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="pill mb-4 inline-block">MODULES</span>
            <h2 className="text-gradient text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              THE FULL LOADOUT
            </h2>
            <p className="text-white/60 max-w-xl mx-auto">Six integrated security modules. One unified platform. Zero blind spots.</p>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <ScrollReveal key={i}>
                <div className="card p-6 hover:scale-[1.02] transition-transform">
                  <BorderBeam />
                  <Icon icon={f.icon} className="w-10 h-10 mb-4" />
                  <h3 className="text-gradient text-lg font-bold mb-2" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{f.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="aurora-bg noise relative overflow-hidden py-24">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="pill mb-4 inline-block">PROCESS</span>
            <h2 className="text-gradient text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              THREE STEPS. THAT'S IT.
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <ScrollReveal key={i}>
                <div className="card p-8 text-center">
                  <div className="count-up text-gradient text-5xl font-bold mb-4" style={{ fontVariantNumeric: "tabular-nums", fontFamily: "Space Grotesk, sans-serif" }}>{s.num}</div>
                  <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{s.title}</h3>
                  <p className="text-white/60 text-sm">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="aurora-bg noise relative overflow-hidden py-24">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="pill mb-4 inline-block">METRICS</span>
            <h2 className="text-gradient text-4xl md:text-5xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              THE NUMBERS DON'T LIE
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <AnimatedStat key={i} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </div>
      </section>

      {/* SCREENSHOT */}
      <ScrollReveal>
        <section className="aurora-bg noise relative overflow-hidden py-24">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <span className="pill mb-4 inline-block">DASHBOARD</span>
            <h2 className="text-gradient text-4xl md:text-5xl font-bold mb-8" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              SEE EVERYTHING. MISS NOTHING.
            </h2>
            <div className="card p-2 rounded-2xl">
              <img
                src="https://picsum.photos/seed/shieldbox-dashboard/1600/900"
                alt="ShieldBox Dashboard Preview"
                className="w-full rounded-xl"
              />
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* PRICING */}
      <section className="aurora-bg noise relative overflow-hidden py-24">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="pill mb-4 inline-block">PRICING</span>
            <h2 className="text-gradient text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              COP YOUR TIER
            </h2>
            <p className="text-white/60 max-w-xl mx-auto">No contracts. Cancel anytime. Start free for 14 days.</p>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, i) => (
              <ScrollReveal key={i}>
                <div className={`card p-8 relative ${plan.popular ? "ring-2 ring-white/30 scale-105" : ""}`}>
                  {plan.popular && (
                    <span className="pill pulse-glow absolute -top-3 left-1/2 -translate-x-1/2 text-xs">
                      MOST POPULAR
                    </span>
                  )}
                  <BorderBeam />
                  <h3 className="text-gradient text-xl font-bold mb-2" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{plan.name}</h3>
                  <p className="text-white/50 text-sm mb-4">{plan.desc}</p>
                  <div className="count-up text-gradient text-5xl font-bold mb-6" style={{ fontVariantNumeric: "tabular-nums", fontFamily: "Space Grotesk, sans-serif" }}>
                    ${plan.price}<span className="text-lg text-white/40">/mo</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-white/70">
                        <Icon icon="streamline-plump:check-circle-color" className="w-4 h-4 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/register">
                    <button className={`w-full ${plan.popular ? "btn-primary magnetic pulse-glow" : "btn-secondary"} py-3`}>
                      {plan.cta}
                    </button>
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="aurora-bg noise relative overflow-hidden py-24">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="pill mb-4 inline-block">TESTIMONIALS</span>
            <h2 className="text-gradient text-4xl md:text-5xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              THE COMMUNITY SPEAKS
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <ScrollReveal key={i}>
                <div className="card p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <img
                      src={`https://api.dicebear.com/7.x/beam/svg?seed=${t.name}`}
                      alt={t.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <div>
                      <div className="font-bold text-sm">{t.name}</div>
                      <div className="text-white/40 text-xs">{t.role}</div>
                    </div>
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed italic">"{t.quote}"</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="aurora-bg noise relative overflow-hidden py-24">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="pill mb-4 inline-block">FAQ</span>
            <h2 className="text-gradient text-4xl md:text-5xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              QUESTIONS? ANSWERED.
            </h2>
          </ScrollReveal>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <ScrollReveal key={i}>
                <div className="card">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-6 text-left"
                    aria-expanded={openFaq === i}
                  >
                    <span className="font-bold text-sm tracking-wide" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{faq.q}</span>
                    <Icon
                      icon={openFaq === i ? "streamline-plump:subtract-circle-color" : "streamline-plump:add-circle-color"}
                      className="w-5 h-5 flex-shrink-0"
                    />
                  </button>
                  {openFaq === i && (
                    <div className="px-6 pb-6 text-white/60 text-sm leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="aurora-bg noise relative overflow-hidden py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal>
            <span className="pill pulse-glow mb-6 inline-block">LIMITED ACCESS</span>
            <h2 className="text-gradient text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              READY TO LOCK DOWN?
            </h2>
            <p className="text-white/60 mb-10 max-w-lg mx-auto">
              Join 340+ companies already protected by ShieldBox. 14-day free trial. No credit card required.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register">
                <button className="btn-primary magnetic pulse-glow text-lg px-10 py-4">
                  START FREE TRIAL
                </button>
              </Link>
              <Link to="/contact">
                <button className="btn-secondary text-lg px-10 py-4">
                  TALK TO SALES
                </button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}