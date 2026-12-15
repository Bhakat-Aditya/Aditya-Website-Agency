import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const processSteps = [
  {
    id: "01",
    phase: "Phase 01 • Discovery",
    duration: "Day 01",
    clientEffort: "30-Min Call",
    title: "The Chat",
    tagline: "Zero jargon. Pure clarity on your business goals.",
    desc: "We sit down for a quick conversation about your customers, your competition, and what will actually make your business stand out online. No confusing tech buzzwords—just a clear, practical blueprint tailored to drive real leads.",
    highlights: [
      "Audit your business goals & local market positioning",
      "Map out high-converting page structure & WhatsApp/call flows",
      "Lock timeline, deliverables & transparent scope upfront",
    ],
    deliverables: ["Brand Blueprint", "Site Architecture", "Scope Lock"],
    statusText: "LIVE DISCOVERY SYNC",
    accent: "#f59e0b", // Amber
    accentSecondary: "#fb923c",
    gradient: "from-amber-400 via-orange-400 to-yellow-300",
    glowRgba: "rgba(245, 158, 11, 0.35)",
    bgAlpha: "rgba(245, 158, 11, 0.12)",
  },
  {
    id: "02",
    phase: "Phase 02 • Engineering",
    duration: "Days 02 – 08",
    clientEffort: "Hands-Free",
    title: "The Build",
    tagline: "Custom-coded from scratch. Zero bloated templates.",
    desc: "While you focus on running your business, I design and engineer every pixel from the ground up using modern MERN architecture, Tailwind CSS, and buttery-smooth GSAP animations—crafted specifically around your brand identity.",
    highlights: [
      "Bespoke responsive UI/UX crafted for Indian mobile & desktop users",
      "60fps GSAP scroll choreography, micro-interactions & custom motion",
      "Clean React/Node.js codebase with booking, forms & API integrations",
    ],
    deliverables: ["Custom UI/UX", "GSAP Motion", "Full-Stack Code"],
    statusText: "COMPILING 60FPS BUILD",
    accent: "#06b6d4", // Cyan
    accentSecondary: "#3b82f6",
    gradient: "from-cyan-400 via-sky-400 to-blue-500",
    glowRgba: "rgba(6, 182, 212, 0.35)",
    bgAlpha: "rgba(6, 182, 212, 0.12)",
  },
  {
    id: "03",
    phase: "Phase 03 • Refinement",
    duration: "Days 09 – 11",
    clientEffort: "Quick Feedback",
    title: "The Review",
    tagline: "Test it live on your own phone before launch.",
    desc: "You receive a private live staging link to click, scroll, and experience your new website firsthand. We fine-tune colors, copy, animations, and mobile responsiveness together until every single section feels effortless.",
    highlights: [
      "Interactive staging link tested across Android, iOS & desktop",
      "Rapid iteration rounds on copy, visuals, and animation pacing",
      "Strict Core Web Vitals, speed & accessibility stress-testing",
    ],
    deliverables: ["Live Staging URL", "Precision Tweaks", "Speed QA"],
    statusText: "STAGING QA PASSED",
    accent: "#a855f7", // Purple
    accentSecondary: "#ec4899",
    gradient: "from-purple-400 via-fuchsia-400 to-pink-500",
    glowRgba: "rgba(168, 85, 247, 0.35)",
    bgAlpha: "rgba(168, 85, 247, 0.12)",
  },
  {
    id: "04",
    phase: "Phase 04 • Launch",
    duration: "Day 12+",
    clientEffort: "100% Ownership",
    title: "Go Live",
    tagline: "Indexed, lightning-fast, and completely yours.",
    desc: "Your digital flagship goes live on ultra-fast global edge servers with SSL security, local Google SEO setup, and clean OpenGraph previews. You walk away with full domain control and 100% source code ownership.",
    highlights: [
      "Custom domain deployment with enterprise SSL & global CDN caching",
      "On-page local SEO metadata, schema & Google indexing setup",
      "Full source code handover with zero vendor lock-in or hidden traps",
    ],
    deliverables: ["Live Deployment", "Local SEO Setup", "Full Ownership"],
    statusText: "SYSTEM ONLINE • 99.9%",
    accent: "#10b981", // Emerald
    accentSecondary: "#84cc16",
    gradient: "from-emerald-400 via-teal-400 to-lime-400",
    glowRgba: "rgba(16, 185, 129, 0.35)",
    bgAlpha: "rgba(16, 185, 129, 0.12)",
  },
];

const StepCard = ({ step, index, onJumpToStep }) => {
  const cardRef = useRef(null);
  const glareRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current || !glareRef.current) return;
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;

    gsap.to(cardRef.current, {
      rotateX,
      rotateY,
      transformPerspective: 1100,
      duration: 0.4,
      ease: "power2.out",
    });

    gsap.to(glareRef.current, {
      background: `radial-gradient(circle at ${x}px ${y}px, ${step.glowRgba} 0%, transparent 58%)`,
      opacity: 1,
      duration: 0.15,
    });
  };

  const handleMouseLeave = () => {
    if (!cardRef.current || !glareRef.current) return;
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.8,
      ease: "elastic.out(1, 0.5)",
    });
    gsap.to(glareRef.current, {
      opacity: 0,
      duration: 0.4,
    });
  };

  const isEven = index % 2 === 0;

  return (
    <div
      id={`process-step-${step.id}`}
      className={`process-step relative flex items-center mb-16 md:mb-28 last:mb-0 w-full ${
        isEven ? "md:flex-row-reverse" : "md:flex-row"
      }`}
    >
      {/* ── CENTER TIMELINE NODE ── */}
      <div className="absolute left-[24px] md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
        {/* Expanding Ripple Aura */}
        <div
          className="process-node-pulse absolute w-16 h-16 md:w-20 md:h-20 rounded-full opacity-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${step.glowRgba} 0%, transparent 70%)`,
          }}
        />
        {/* Rotating Dashed Orbit */}
        <div
          className="process-orbit absolute w-14 h-14 md:w-16 md:h-16 rounded-full border border-dashed opacity-30 pointer-events-none"
          style={{ borderColor: step.accent }}
        />
        {/* Node Circle */}
        <button
          type="button"
          onClick={() => onJumpToStep(step.id)}
          aria-label={`Focus step ${step.id}: ${step.title}`}
          className="process-dot cursor-hover relative w-11 h-11 md:w-14 md:h-14 rounded-full bg-zinc-950 border-2 border-zinc-800 flex items-center justify-center transition-all duration-300 shadow-lg"
        >
          <span className="process-dot-text font-mono font-black text-sm md:text-base text-zinc-500 tracking-tighter">
            {step.id}
          </span>
        </button>
      </div>

      {/* ── HORIZONTAL CONNECTOR BEAM (DESKTOP) ── */}
      <div
        className={`process-connector hidden md:block absolute top-1/2 -translate-y-1/2 h-[2px] w-16 z-10 pointer-events-none ${
          isEven ? "origin-left left-1/2 ml-7" : "origin-right right-1/2 mr-7"
        }`}
        style={{
          background: isEven
            ? `linear-gradient(to right, ${step.accent}, transparent)`
            : `linear-gradient(to left, ${step.accent}, transparent)`,
        }}
      />

      {/* ── CONTENT CARD WRAPPER ── */}
      <div
        className={`w-full pl-[58px] sm:pl-[68px] md:pl-0 md:w-1/2 ${
          isEven ? "md:pr-20" : "md:pl-20"
        }`}
      >
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="process-card group relative rounded-[2rem] bg-zinc-900/75 backdrop-blur-xl border border-white/10 p-6 sm:p-8 shadow-2xl overflow-hidden transition-colors duration-300"
          style={{ transformStyle: "preserve-3d", willChange: "transform" }}
        >
          {/* Mouse-following glare */}
          <div
            ref={glareRef}
            className="pointer-events-none absolute inset-0 opacity-0 mix-blend-screen z-0"
          />

          {/* Top accent ribbon */}
          <div
            className="absolute top-0 left-0 right-0 h-[3px] opacity-75 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background: `linear-gradient(90deg, ${step.accent}, ${step.accentSecondary}, transparent)`,
            }}
          />

          {/* Subtle ambient corner glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 w-52 h-52 rounded-full blur-3xl opacity-25 group-hover:opacity-55 transition-opacity duration-500"
            style={{ backgroundColor: step.accent }}
          />

          {/* Giant watermark step number */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-4 right-4 font-black text-[6.5rem] sm:text-[8rem] leading-none tracking-tighter select-none opacity-[0.04] group-hover:opacity-[0.08] transition-opacity duration-500"
            style={{ color: step.accent }}
          >
            {step.id}
          </span>

          <div className="relative z-10 flex flex-col gap-5">
            {/* Top Meta Row: Phase + Duration + Effort */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10">
                <span
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{
                    backgroundColor: step.accent,
                    boxShadow: `0 0 10px ${step.accent}`,
                  }}
                />
                <span
                  className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em]"
                  style={{ color: step.accent }}
                >
                  {step.phase}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-zinc-950/90 border border-white/10 text-zinc-300">
                  ⏱ {step.duration}
                </span>
                <span
                  className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border"
                  style={{
                    backgroundColor: step.bgAlpha,
                    borderColor: `${step.accent}40`,
                    color: step.accent,
                  }}
                >
                  {step.clientEffort}
                </span>
              </div>
            </div>

            {/* Title & Tagline */}
            <div>
              <h3 className="text-3xl sm:text-4xl font-black uppercase tracking-tighter text-white leading-none">
                <span
                  className={`text-transparent bg-clip-text bg-gradient-to-r ${step.gradient}`}
                >
                  {step.id}.
                </span>{" "}
                {step.title}
              </h3>
              <p
                className="mt-2 text-sm sm:text-base font-semibold tracking-tight"
                style={{ color: step.accentSecondary }}
              >
                {step.tagline}
              </p>
            </div>

            {/* Description */}
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              {step.desc}
            </p>

            {/* Detailed Action Breakdown */}
            <div className="rounded-2xl bg-black/45 border border-white/5 p-4 space-y-2.5">
              {step.highlights.map((item, hIdx) => (
                <div
                  key={hIdx}
                  className="process-detail-item flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed"
                >
                  <span
                    className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                    style={{
                      backgroundColor: step.accent,
                      boxShadow: `0 0 8px ${step.accent}`,
                    }}
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Bottom Row: Deliverable Pills + Live Micro-Telemetry */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/10">
              <div className="flex flex-wrap gap-1.5">
                {step.deliverables.map((deliv, dIdx) => (
                  <span
                    key={dIdx}
                    className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-zinc-950 text-zinc-300 border border-white/10"
                  >
                    ✓ {deliv}
                  </span>
                ))}
              </div>

              {/* Animated live status pill */}
              <div className="inline-flex items-center gap-1.5 font-mono text-[9.5px] tracking-widest uppercase text-zinc-400">
                <span className="flex gap-0.5 items-end h-3">
                  <span
                    className="process-eq-bar w-[2px] h-1.5 rounded-full"
                    style={{ backgroundColor: step.accent }}
                  />
                  <span
                    className="process-eq-bar w-[2px] h-3 rounded-full"
                    style={{ backgroundColor: step.accent }}
                  />
                  <span
                    className="process-eq-bar w-[2px] h-2 rounded-full"
                    style={{ backgroundColor: step.accent }}
                  />
                </span>
                <span>{step.statusText}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Process() {
  const containerRef = useRef(null);
  const [activeStepId, setActiveStepId] = useState("01");

  const handleJumpToStep = (stepId) => {
    setActiveStepId(stepId);
    const el = document.getElementById(`process-step-${stepId}`);
    if (!el) return;
    if (window.lenis) {
      window.lenis.scrollTo(el, { offset: -120, duration: 1.0 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const handleJumpToContact = () => {
    const footerEl = document.getElementById("footer");
    if (!footerEl) return;
    if (window.lenis) {
      window.lenis.scrollTo(footerEl, { duration: 1.3 });
    } else {
      footerEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  useGSAP(
    () => {
      // 1. Header Kinetic Entrance
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".process-header",
          start: "top 85%",
        },
      });

      headerTl
        .from(".process-badge", {
          y: -20,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
        })
        .from(
          ".process-title-word",
          {
            y: 70,
            opacity: 0,
            rotationX: -25,
            duration: 0.85,
            stagger: 0.12,
            ease: "power4.out",
          },
          "-=0.35"
        )
        .from(
          ".process-sub",
          {
            y: 25,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.45"
        )
        .from(
          ".process-quick-pill",
          {
            y: 18,
            opacity: 0,
            scale: 0.9,
            duration: 0.45,
            stagger: 0.08,
            ease: "back.out(1.7)",
          },
          "-=0.3"
        );

      // 2. Ambient floating orbs breathing
      gsap.to(".process-ambient-orb-1", {
        x: 40,
        y: -30,
        scale: 1.15,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".process-ambient-orb-2", {
        x: -35,
        y: 35,
        scale: 1.2,
        duration: 7.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // 3. Continuous rotation for step orbital rings
      gsap.to(".process-orbit", {
        rotation: 360,
        duration: 10,
        repeat: -1,
        ease: "none",
      });

      // 4. Lively equalizer bar micro-animation
      gsap.utils.toArray(".process-eq-bar").forEach((bar, idx) => {
        gsap.to(bar, {
          scaleY: gsap.utils.random(0.35, 1.4),
          transformOrigin: "bottom center",
          duration: gsap.utils.random(0.35, 0.7),
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: (idx % 3) * 0.12,
        });
      });

      // 5. Center Energy Spine Scrubbing & Traveling Orb
      gsap.to(".process-line-fill", {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".process-container",
          start: "top center",
          end: "bottom center",
          scrub: 0.3,
        },
      });

      gsap.to(".process-energy-spark", {
        top: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: ".process-container",
          start: "top center",
          end: "bottom center",
          scrub: 0.3,
        },
      });

      // 6. Per-Step Dramatic Choreography
      const steps = gsap.utils.toArray(".process-step");
      steps.forEach((stepEl, i) => {
        const stepData = processSteps[i];
        const card = stepEl.querySelector(".process-card");
        const dot = stepEl.querySelector(".process-dot");
        const dotText = stepEl.querySelector(".process-dot-text");
        const pulse = stepEl.querySelector(".process-node-pulse");
        const connector = stepEl.querySelector(".process-connector");
        const detailItems = stepEl.querySelectorAll(".process-detail-item");

        const isEven = i % 2 === 0;

        // Card directional 3D reveal
        gsap.from(card, {
          x: isEven ? 60 : -60,
          y: 45,
          opacity: 0,
          scale: 0.94,
          rotationY: isEven ? -8 : 8,
          transformPerspective: 1000,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: stepEl,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        });

        // Staggered highlights inside card
        gsap.from(detailItems, {
          x: -15,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: stepEl,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });

        // Horizontal connector laser shoot
        if (connector) {
          gsap.from(connector, {
            scaleX: 0,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: stepEl,
              start: "top 68%",
              toggleActions: "play none none reverse",
            },
          });
        }

        // Node activation when spine reaches center
        ScrollTrigger.create({
          trigger: stepEl,
          start: "top 58%",
          end: "bottom 42%",
          onEnter: () => setActiveStepId(stepData.id),
          onEnterBack: () => setActiveStepId(stepData.id),
        });

        gsap.to(dot, {
          borderColor: stepData.accent,
          backgroundColor: "#09090b",
          boxShadow: `0 0 25px ${stepData.glowRgba}`,
          scale: 1.12,
          duration: 0.4,
          scrollTrigger: {
            trigger: stepEl,
            start: "top 60%",
            toggleActions: "play none none reverse",
          },
        });

        gsap.to(dotText, {
          color: stepData.accent,
          duration: 0.3,
          scrollTrigger: {
            trigger: stepEl,
            start: "top 60%",
            toggleActions: "play none none reverse",
          },
        });

        gsap.to(pulse, {
          opacity: 0.9,
          scale: 1.35,
          duration: 0.6,
          scrollTrigger: {
            trigger: stepEl,
            start: "top 60%",
            toggleActions: "play none none reverse",
          },
        });
      });

      // 7. Bottom Launch CTA Reveal
      gsap.from(".process-bottom-cta", {
        y: 45,
        opacity: 0,
        scale: 0.96,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".process-bottom-cta",
          start: "top 88%",
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-zinc-950 py-28 sm:py-36 overflow-hidden border-t border-white/5"
    >
      {/* Subtle Blueprint Grid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.35) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Vibrant Ambient Glow Orbs */}
      <div
        aria-hidden="true"
        className="process-ambient-orb-1 pointer-events-none absolute top-20 -left-32 w-[45vw] h-[45vw] max-w-[550px] max-h-[550px] rounded-full blur-[130px] opacity-25"
        style={{
          background:
            "radial-gradient(circle, rgba(245,158,11,0.5) 0%, rgba(6,182,212,0.2) 55%, transparent 80%)",
        }}
      />
      <div
        aria-hidden="true"
        className="process-ambient-orb-2 pointer-events-none absolute bottom-20 -right-32 w-[45vw] h-[45vw] max-w-[550px] max-h-[550px] rounded-full blur-[130px] opacity-25"
        style={{
          background:
            "radial-gradient(circle, rgba(168,85,247,0.45) 0%, rgba(16,185,129,0.25) 55%, transparent 80%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        {/* ── KINETIC HEADER ── */}
        <div className="process-header text-center mb-16 sm:mb-24">
          <div className="process-badge inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
            </span>
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.26em] text-amber-300 font-semibold">
              4-Step Production Engine • Idea to Launch
            </span>
          </div>

          <h2 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.95]">
            <span className="process-title-word inline-block text-white mr-3 sm:mr-5">
              How It
            </span>
            <span className="process-title-word inline-block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-cyan-400 to-emerald-400">
              Works.
            </span>
          </h2>

          <p className="process-sub mt-5 max-w-2xl mx-auto text-zinc-400 text-base sm:text-lg leading-relaxed">
            A fast, transparent workflow built for busy business owners—so you
            go from a simple WhatsApp chat to a high-converting custom website
            without touching a single line of code.
          </p>

          {/* Interactive Step Jump Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {processSteps.map((step) => {
              const isSelected = activeStepId === step.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => handleJumpToStep(step.id)}
                  className="process-quick-pill cursor-hover inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-wider border transition-all duration-300 hover:scale-105"
                  style={{
                    backgroundColor: isSelected
                      ? step.bgAlpha
                      : "rgba(24,24,27,0.7)",
                    borderColor: isSelected
                      ? step.accent
                      : "rgba(255,255,255,0.1)",
                    color: isSelected ? "#ffffff" : "#a1a1aa",
                    boxShadow: isSelected ? `0 0 18px ${step.glowRgba}` : "none",
                  }}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: step.accent }}
                  />
                  <span>
                    {step.id}. {step.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── TIMELINE CONTAINER ── */}
        <div className="process-container relative max-w-6xl mx-auto">
          {/* Background Spine Track */}
          <div className="absolute top-0 bottom-0 left-[24px] md:left-1/2 -translate-x-1/2 w-[3px] bg-zinc-800/80 rounded-full" />

          {/* Multi-Color Gradient Energy Beam */}
          <div
            className="process-line-fill absolute top-0 bottom-0 left-[24px] md:left-1/2 -translate-x-1/2 w-[3px] rounded-full origin-top scale-y-0 z-10"
            style={{
              background:
                "linear-gradient(180deg, #f59e0b 0%, #06b6d4 35%, #a855f7 68%, #10b981 100%)",
              boxShadow:
                "0 0 18px rgba(6,182,212,0.55), 0 0 32px rgba(245,158,11,0.35)",
            }}
          />

          {/* Leading Energy Spark */}
          <div
            className="process-energy-spark pointer-events-none absolute top-0 left-[24px] md:left-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white z-20"
            style={{
              boxShadow:
                "0 0 15px #ffffff, 0 0 30px #fbbf24, 0 0 45px #06b6d4",
            }}
          />

          {processSteps.map((step, i) => (
            <StepCard
              key={step.id}
              step={step}
              index={i}
              onJumpToStep={handleJumpToStep}
            />
          ))}
        </div>

        {/* ── BOTTOM ZERO-STRESS SUMMARY BANNER ── */}
        <div className="process-bottom-cta mt-20 sm:mt-28 max-w-5xl mx-auto rounded-[2rem] bg-gradient-to-r from-zinc-900/90 via-zinc-900/75 to-zinc-900/90 border border-white/10 p-6 sm:p-10 backdrop-blur-xl relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              background:
                "radial-gradient(circle at 20% 50%, rgba(245,158,11,0.2), transparent 50%), radial-gradient(circle at 80% 50%, rgba(16,185,129,0.2), transparent 50%)",
            }}
          />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-emerald-400 font-bold mb-2">
                ✦ Zero Stress Guarantee
              </p>
              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
                Ready to start Step 01 today?
              </h3>
              <p className="text-zinc-400 text-sm sm:text-base mt-1.5 max-w-xl">
                Average turnaround is just 6–14 days from our first call to a
                live, Google-indexed website.
              </p>
            </div>

            <button
              type="button"
              onClick={handleJumpToContact}
              className="cursor-hover group shrink-0 inline-flex items-center gap-3 px-7 py-4 rounded-full bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400 text-black font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_0_30px_rgba(245,158,11,0.3)] hover:scale-105 transition-all duration-300"
            >
              <span>Start The Chat</span>
              <span className="group-hover:translate-x-1 transition-transform duration-200">
                →
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
