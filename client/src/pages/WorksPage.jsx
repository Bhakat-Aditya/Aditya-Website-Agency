import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import projectsData from "../data/portfolio.json";
import PremiumScroll from "../components/PremiumScroll";

gsap.registerPlugin(ScrollTrigger);

const GRAIN_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

const ProjectPreview = ({ src, alt, accentColor, liveLink }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(!src);

  return (
    <div className="relative w-full aspect-[16/10] bg-zinc-900 rounded-2xl overflow-hidden border border-white/10 flex items-center justify-center group/img">
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-zinc-900">
          <div className="w-7 h-7 rounded-full border-2 border-zinc-700 border-t-amber-400 animate-spin" />
          <span className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase">
            Loading Preview
          </span>
        </div>
      )}

      {hasError ? (
        <div
          className="relative w-full h-full flex flex-col items-center justify-center p-6 text-center overflow-hidden"
          style={{
            background: `radial-gradient(circle at 50% 40%, ${accentColor}25 0%, #09090b 75%)`,
          }}
        >
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3 border"
            style={{
              backgroundColor: `${accentColor}15`,
              borderColor: `${accentColor}40`,
              color: accentColor,
            }}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"
              />
            </svg>
          </div>
          <p className="text-sm font-black uppercase tracking-wider text-white">
            {alt}
          </p>
          <p className="text-[11px] font-mono text-zinc-400 mt-1 truncate max-w-full">
            {liveLink?.replace(/^https?:\/\//, "")}
          </p>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover transition-all duration-700 group-hover/img:scale-105 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Subtle accent tint */}
      <div
        className="pointer-events-none absolute inset-0 opacity-15 mix-blend-overlay"
        style={{ backgroundColor: accentColor }}
      />
    </div>
  );
};

export default function WorksPage({ onNavigateHome }) {
  const containerRef = useRef(null);
  const gridRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = useMemo(() => {
    const uniqueCats = Array.from(
      new Set(projectsData.map((p) => p.category).filter(Boolean))
    );
    return ["All", "High-End Featured", ...uniqueCats];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projectsData;
    if (activeFilter === "High-End Featured") {
      return projectsData.filter((p) => p.featured);
    }
    return projectsData.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  // Ensure page starts from top cleanly on mount
  useEffect(() => {
    if (window.lenis) {
      window.lenis.scrollTo(0, { immediate: true });
      requestAnimationFrame(() => {
        window.lenis?.resize();
        ScrollTrigger.refresh();
      });
    } else {
      window.scrollTo(0, 0);
      ScrollTrigger.refresh();
    }
  }, []);

  // Hero & header entrance animations
  useGSAP(
    () => {
      const tl = gsap.timeline();
      tl.from(".wp-badge", {
        y: -20,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
      })
        .from(
          ".wp-title-line",
          {
            y: 60,
            opacity: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power4.out",
          },
          "-=0.35"
        )
        .from(
          ".wp-subtitle",
          {
            y: 25,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
          },
          "-=0.45"
        )
        .from(
          ".wp-stat",
          {
            y: 20,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: "power2.out",
          },
          "-=0.35"
        )
        .from(
          ".wp-filter-bar",
          {
            y: 20,
            opacity: 0,
            duration: 0.55,
            ease: "power2.out",
          },
          "-=0.25"
        );
    },
    { scope: containerRef }
  );

  // Animate cards cleanly whenever filter changes
  useEffect(() => {
    if (!gridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".work-detail-card",
        { y: 36, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeFilter]);

  const handleBackHome = (e) => {
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome();
    }
  };

  return (
    <main
      ref={containerRef}
      className="relative min-h-screen bg-zinc-950 text-white overflow-x-hidden selection:bg-amber-400 selection:text-black"
    >
      <PremiumScroll />

      {/* Subtle film grain overlay matching Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[50] mix-blend-overlay opacity-20"
        style={{
          backgroundImage: GRAIN_SVG,
          backgroundRepeat: "repeat",
          backgroundSize: "220px 220px",
        }}
      />

      {/* Ambient radial lighting */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <div
          className="absolute -top-40 -left-40 w-[55vw] h-[55vw] max-w-[700px] max-h-[700px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(245,158,11,0.09) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 right-0 w-[50vw] h-[50vw] max-w-[650px] max-h-[650px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* ── STICKY TOP NAVIGATION BAR ───────────────────────────── */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-zinc-950/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          <a
            href="/"
            onClick={handleBackHome}
            className="cursor-hover group inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 hover:bg-amber-400 text-white hover:text-black border border-white/10 hover:border-amber-400 transition-all duration-300 text-xs font-mono font-bold uppercase tracking-widest"
          >
            <span className="group-hover:-translate-x-1 transition-transform duration-200">
              ←
            </span>
            <span>Back to Home</span>
          </a>

          <div className="hidden md:flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
            </span>
            <span className="font-mono text-[11px] tracking-[0.26em] uppercase text-zinc-400">
              Aditya Web Agency // Works Archive
            </span>
          </div>

          <a
            href="tel:+919476477956"
            className="cursor-hover inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-400/10 hover:bg-amber-400 text-amber-300 hover:text-black border border-amber-400/30 transition-all duration-300 text-xs font-mono font-bold uppercase tracking-wider"
          >
            <span>Book Free Consult</span>
          </a>
        </div>
      </header>

      {/* ── HERO HEADER SECTION ─────────────────────────────────── */}
      <section className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-10">
        <div className="wp-badge inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-6">
          <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_10px_#fbbf24]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber-300 font-semibold">
            Detailed Case Archive • {projectsData.length} Live Builds
          </span>
        </div>

        <h1 className="overflow-hidden">
          <span className="wp-title-line block text-4xl sm:text-6xl lg:text-8xl font-black tracking-tighter uppercase italic leading-[0.95] text-white">
            Our Works{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-500">
              In Detail.
            </span>
          </span>
        </h1>

        <p className="wp-subtitle mt-6 max-w-3xl text-zinc-400 text-base sm:text-lg leading-relaxed">
          A complete, readable breakdown of every project shipped for Indian
          businesses — covering the exact scope delivered, frameworks engineered,
          turnaround timeline, genuine client feedback, and estimated budget
          ranges.
        </p>

        {/* Summary KPI Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-10">
          {[
            { label: "Total Projects", value: `${projectsData.length} Live` },
            { label: "Flagship Builds", value: `${projectsData.filter((p) => p.featured).length} Featured` },
            { label: "Typical Delivery", value: "6 – 14 Days" },
            { label: "Client Rating", value: "5.0 ★ India" },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="wp-stat rounded-2xl bg-zinc-900/60 border border-white/10 p-4 sm:p-5 backdrop-blur-md"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                {stat.label}
              </p>
              <p className="text-xl sm:text-2xl font-black tracking-tight text-white mt-1">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Category Filter Tabs */}
        <div className="wp-filter-bar mt-10 flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? projectsData.length
                : cat === "High-End Featured"
                ? projectsData.filter((p) => p.featured).length
                : projectsData.filter((p) => p.category === cat).length;

            const isActive = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`cursor-hover px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-all duration-300 border flex items-center gap-2 ${
                  isActive
                    ? "bg-amber-400 text-black border-amber-400 font-bold shadow-[0_0_20px_rgba(251,191,36,0.3)]"
                    : "bg-zinc-900/70 text-zinc-400 border-white/10 hover:text-white hover:border-white/25"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? "bg-black/20 text-black"
                      : "bg-white/5 text-zinc-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ── DETAILED PORTFOLIO CARDS GRID ───────────────────────── */}
      <section
        ref={gridRef}
        aria-label="Detailed Portfolio Works"
        className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pb-24 space-y-8"
      >
        {filteredProjects.map((project, index) => (
          <article
            key={project.id}
            className="work-detail-card group relative rounded-[2rem] bg-zinc-900/65 backdrop-blur-xl border border-white/10 p-5 sm:p-8 lg:p-10 transition-all duration-500 overflow-hidden"
          >
            {/* Hover ambient glow with project accent color */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700"
              style={{
                background: `radial-gradient(ellipse at 70% 30%, ${project.accentColor}1c 0%, ${project.accentColor}08 45%, transparent 75%)`,
              }}
            />

            {/* Hover crisp accent border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                boxShadow: `inset 0 0 0 1px ${project.accentColor}50, 0 25px 65px -20px ${project.accentColor}25`,
              }}
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
              {/* LEFT COLUMN: Image + Quick Action */}
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="relative">
                  <ProjectPreview
                    src={project.imagePath}
                    alt={project.title}
                    accentColor={project.accentColor}
                    liveLink={project.liveLink}
                  />

                  {/* Index & Featured Pill */}
                  <div className="absolute top-3 left-3 flex items-center gap-2 z-20">
                    <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 font-mono text-[10px] font-bold tracking-widest text-white">
                      #{String(index + 1).padStart(2, "0")}
                    </span>
                    {project.featured && (
                      <span
                        className="px-2.5 py-1 rounded-full backdrop-blur-md border font-mono text-[10px] font-bold uppercase tracking-wider text-black"
                        style={{
                          backgroundColor: project.accentColor,
                          borderColor: project.accentColor,
                        }}
                      >
                        ✦ High-End Flagship
                      </span>
                    )}
                  </div>
                </div>

                {/* Live Link CTA */}
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="cursor-hover group/link w-full flex items-center justify-between px-5 py-3.5 rounded-2xl bg-white text-black font-bold text-sm transition-all duration-300 hover:scale-[1.015]"
                  style={{
                    boxShadow: `0 10px 30px -10px ${project.accentColor}45`,
                  }}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: project.accentColor }}
                    />
                    Visit Live Website
                  </span>
                  <span className="font-mono text-xs uppercase tracking-wider flex items-center gap-1.5">
                    Open Site
                    <span className="group-hover/link:translate-x-1 group-hover/link:-translate-y-0.5 transition-transform duration-200">
                      ↗
                    </span>
                  </span>
                </a>
              </div>

              {/* RIGHT COLUMN: Complete Detailed Breakdown */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                {/* Category & Title */}
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{
                        backgroundColor: project.accentColor,
                        boxShadow: `0 0 12px ${project.accentColor}`,
                      }}
                    />
                    <span
                      className="font-mono text-xs font-bold tracking-[0.22em] uppercase"
                      style={{ color: project.accentColor }}
                    >
                      {project.clientType}
                    </span>
                    {project.category && (
                      <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-zinc-400">
                        {project.category}
                      </span>
                    )}
                  </div>

                  <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
                    {project.title}
                  </h2>

                  <p className="mt-3 text-zinc-300 text-sm sm:text-base leading-relaxed">
                    {project.shortPitch}
                  </p>
                </div>

                {/* Key Metrics Trio: Delivery Time, Budget Range, Scope Type */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-2xl bg-zinc-950/80 border border-white/10 p-3.5 sm:p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Delivery Time
                    </p>
                    <p className="text-base sm:text-lg font-black text-white mt-1">
                      {project.deliveryTime}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-zinc-950/80 border border-white/10 p-3.5 sm:p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Estimated Budget Range
                    </p>
                    <p
                      className="text-base sm:text-lg font-black mt-1"
                      style={{ color: project.accentColor }}
                    >
                      {project.budgetRange}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-zinc-950/80 border border-white/10 p-3.5 sm:p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Build Status
                    </p>
                    <p className="text-base sm:text-lg font-black text-emerald-400 mt-1 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      Live Production
                    </p>
                  </div>
                </div>

                {/* Work Done Breakdown */}
                <div className="rounded-2xl bg-black/40 border border-white/5 p-4 sm:p-5">
                  <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-zinc-400 mb-3">
                    Work Done & Deliverables
                  </h3>
                  <ul className="space-y-2">
                    {project.workDone?.map((task, tIdx) => (
                      <li
                        key={tIdx}
                        className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed"
                      >
                        <span
                          className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: project.accentColor }}
                        />
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Frameworks Used */}
                <div>
                  <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-zinc-400 mb-2.5">
                    Frameworks & Stack Used
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.frameworks?.map((fw, fIdx) => (
                      <span
                        key={fIdx}
                        className="px-3 py-1 rounded-full bg-zinc-950 text-zinc-200 font-mono text-xs border border-white/10"
                      >
                        {fw}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Client Response */}
                <div
                  className="rounded-2xl bg-zinc-950/75 border border-white/10 p-4 sm:p-5"
                  style={{
                    borderLeftWidth: "3px",
                    borderLeftColor: project.accentColor,
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-400">
                      Client Response
                    </span>
                    <span className="text-amber-400 text-xs tracking-widest">
                      ★★★★★
                    </span>
                  </div>
                  <p className="text-sm text-zinc-200 italic leading-relaxed">
                    {project.clientResponse}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* ── BOTTOM CALL TO ACTION ───────────────────────────────── */}
      <section className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pb-20">
        <div className="rounded-[2.25rem] bg-gradient-to-br from-zinc-900/90 via-zinc-950 to-zinc-900/90 border border-white/15 p-8 sm:p-12 lg:p-14 text-center relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-amber-500/15 blur-3xl rounded-full"
          />

          <p className="font-mono text-xs uppercase tracking-[0.28em] text-amber-400 mb-3">
            Custom Build Inquiry
          </p>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tighter uppercase italic text-white">
            Want Results Like These?
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-zinc-400 text-sm sm:text-base">
            Every business has unique goals. Tell us what you need and get a
            tailored timeline and budget range within 24 hours.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="tel:+919476477956"
              className="cursor-hover px-7 py-3.5 rounded-full bg-amber-400 hover:bg-amber-300 text-black font-black text-sm uppercase tracking-wider transition-all duration-300 hover:scale-105 shadow-[0_0_30px_rgba(251,191,36,0.35)]"
            >
              Call +91 94764 77956
            </a>
            <a
              href="/"
              onClick={handleBackHome}
              className="cursor-hover px-7 py-3.5 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/15 font-bold text-sm uppercase tracking-wider transition-all duration-300"
            >
              ← Return to Main Site
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
