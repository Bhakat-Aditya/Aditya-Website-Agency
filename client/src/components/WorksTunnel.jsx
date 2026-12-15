import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import projectsData from "../data/portfolio.json";

gsap.registerPlugin(ScrollTrigger);

// 1. Safe Image Loader
const SafeImage = ({ src, alt, accentColor }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative w-full h-full bg-zinc-900 rounded-2xl overflow-hidden flex items-center justify-center border border-zinc-800">
      {!isLoaded && !hasError && (
        <div className="absolute flex flex-col items-center gap-2">
          <div className="w-8 h-8 rounded-full border-4 border-zinc-700 border-t-zinc-300 animate-spin"></div>
          <span className="text-xs font-mono text-zinc-500 tracking-widest">
            LOADING ASSET...
          </span>
        </div>
      )}
      {hasError && (
        <div className="absolute flex flex-col items-center gap-2">
          <span className="text-xs font-mono text-zinc-600 tracking-widest">
            ASSET NOT FOUND
          </span>
        </div>
      )}
      <img
        src={src}
        alt={alt}
        decoding="async" /* THIS STOPS THE IMAGE FROM FREEZING THE SCROLL */
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"}`}
      />
      <div
        className="absolute inset-0 opacity-20 mix-blend-overlay"
        style={{ backgroundColor: accentColor }}
      ></div>
    </div>
  );
};

// 2. The Main Z-Axis Scroll Component
export default function WorksTunnel() {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Filter only high-end featured projects for the main tunnel animation
  const featuredProjects = projectsData.filter((project) => project.featured);

  // The Slides Array
  const tunnelItems = [
    { id: "intro1", isIntro: true, title: "HERE ARE MY WORKS" },
    { id: "intro2", isBonglishPitch: true, title: "The Capability Pitch" },
    ...featuredProjects,
  ];

  const handleOpenPortfolio = (e) => {
    e.preventDefault();
    window.history.pushState({}, "", "/?page=works");
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  useGSAP(
    () => {
      const items = gsap.utils.toArray(".tunnel-item");
      const totalItems = items.length;

      // 0 EXISTENCE: Start everything tiny (scale 0) and invisible
      gsap.set(items, {
        opacity: 0,
        scale: 0,
        transformOrigin: "center center",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: `+=${totalItems * 120}%`,
          pin: true,
          scrub: 1,
          onUpdate: (self) => {
            const currentIdx = Math.min(
              Math.floor(self.progress * totalItems),
              totalItems - 1,
            );
            setActiveIndex(currentIdx);
          },
        },
      });

      // Animate the Side Scale Progress Line
      tl.to(
        ".progress-fill",
        {
          height: "100%",
          width: "100%",
          ease: "none",
        },
        0,
      );

      // Step 1: The First Intro Title grows from 0 to 1 on first scroll
      tl.to(items[0], {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "power2.out",
      });

      // Step 2: Loop through all items and make them fly past the camera
      for (let i = 0; i < totalItems - 1; i++) {
        tl.to(
          items[i],
          {
            scale: 5, // Flies past the screen
            opacity: 0,
            duration: 1,
            ease: "power2.inOut",
          },
          `sync${i}`,
        ).to(
          items[i + 1],
          {
            scale: 1, // Next item grows from 0 to 1
            opacity: 1,
            duration: 1,
            ease: "power2.inOut",
          },
          `sync${i}`,
        );
      }

      tl.to(items[totalItems - 1], { opacity: 1, duration: 0.5 });
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full bg-zinc-950 overflow-hidden flex items-center justify-center"
    >
      {/* REDIRECT BUTTON TO FULL PORTFOLIO DETAILS PAGE */}
      <a
        href="/?page=works"
        onClick={handleOpenPortfolio}
        className="cursor-hover group absolute bottom-6 left-5 md:bottom-8 md:left-10 z-50 inline-flex items-center gap-3 px-4 py-2.5 sm:px-5 sm:py-3 rounded-full bg-zinc-950/85 hover:bg-amber-400 backdrop-blur-xl border border-amber-400/40 hover:border-amber-400 text-white hover:text-black shadow-[0_10px_30px_rgba(0,0,0,0.75),0_0_20px_rgba(245,158,11,0.2)] transition-all duration-300 hover:scale-105"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 group-hover:bg-black opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400 group-hover:bg-black" />
        </span>
        <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider">
          All Works in Detail
        </span>
        <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-white/10 group-hover:bg-black/15 text-amber-300 group-hover:text-black transition-colors">
          {projectsData.length}
        </span>
        <span className="group-hover:translate-x-1 transition-transform duration-200 font-bold">
          →
        </span>
      </a>

      {/* THE SIDE SCALE TRACKER (Only handles the dots and progress line) */}
      <div
        className="
    absolute 
    
    /* ✅ MOBILE (top horizontal centered) */
    top-4 left-1/2 -translate-x-1/2 w-[80vw] h-1 flex-row
    
    /* ✅ DESKTOP (right vertical) */
    md:top-1/2 md:left-auto md:right-10 md:-translate-x-0 md:-translate-y-1/2 md:h-[40vh] md:w-1 md:flex-col
    
    bg-zinc-800 rounded-full z-50 flex justify-between items-center
  "
      >
        {/* Progress fill */}
        <div
          className="
      progress-fill 
      absolute 
      md:top-0 md:left-0 md:w-full md:h-[0%]
      
      top-0 left-0 h-full w-[0%]
      
      bg-amber-500 rounded-full shadow-[0_0_15px_rgba(245,158,11,0.8)]
    "
        ></div>

        {/* Dots */}
        {tunnelItems.map((_, idx) => (
          <div
            key={`dot-${idx}`}
            className={`w-3 h-3 rounded-full z-10 transition-all duration-500 ${
              activeIndex === idx
                ? "bg-white shadow-[0_0_15px_white] scale-150"
                : "bg-zinc-700 scale-100"
            }`}
          />
        ))}
      </div>

      {/* THE TUNNEL ITEMS (Rendered in the center of the screen) */}
      {tunnelItems.map((item) => (
        <div
          key={item.id}
          className="tunnel-item absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-6 md:w-[70vw] max-w-6xl flex items-center justify-center cursor-hover"
          style={{
            willChange: "transform, opacity",
            backfaceVisibility: "hidden",
          }}
        >
          {item.isIntro ? (
            // 1st SLIDE: "SEE MY WORKS"
            <h2 className="text-5xl md:text-8xl lg:text-9xl font-black text-center tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-600">
              {item.title}
            </h2>
          ) : item.isBonglishPitch ? (
            // 2nd SLIDE: NEW BONGLISH PITCH
            <h2 className="text-3xl md:text-5xl lg:text-7xl font-black text-center tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-600 max-w-4xl leading-tight drop-shadow-2xl">
              "Eta dekhle apni clear idea peye jaben ami apnar website koto
              bhalo banate pari."
            </h2>
          ) : (
            // REST OF SLIDES: THE PROJECT CARDS
            <div
              className="group/workcard relative w-full flex flex-col md:flex-row gap-8 items-center bg-zinc-900/90 backdrop-blur-md p-6 md:p-10 rounded-3xl border border-zinc-800/80 shadow-2xl transition-all duration-500 overflow-hidden"
            >
              {/* Faint ambient accent glow on card hover */}
              <div
                className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover/workcard:opacity-100 transition-opacity duration-700 ease-out"
                style={{
                  background: `radial-gradient(ellipse at 60% 50%, ${item.accentColor}20 0%, ${item.accentColor}08 45%, transparent 75%)`,
                }}
              />

              {/* Faint accent border highlight on card hover */}
              <div
                className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover/workcard:opacity-100 transition-opacity duration-500 ease-out"
                style={{
                  boxShadow: `inset 0 0 0 1px ${item.accentColor}45, 0 20px 60px -15px ${item.accentColor}25`,
                }}
              />

              <div className="relative z-10 w-full md:w-1/2 h-48 md:h-[400px]">
                <SafeImage
                  src={item.imagePath}
                  alt={item.title}
                  accentColor={item.accentColor}
                />
              </div>

              <div className="relative z-10 w-full md:w-1/2 flex flex-col justify-center text-left">
                <div className="inline-flex items-center gap-2 mb-2.5">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{
                      backgroundColor: item.accentColor,
                      boxShadow: `0 0 10px ${item.accentColor}`,
                    }}
                  />
                  <p
                    className="font-mono text-xs font-bold tracking-[0.22em] uppercase"
                    style={{ color: item.accentColor }}
                  >
                    {item.clientType}
                  </p>
                </div>

                <h3 className="text-3xl md:text-5xl font-black text-white mb-3.5 leading-none tracking-tighter">
                  {item.title}
                </h3>

                <p className="text-zinc-300 text-sm md:text-base leading-relaxed mb-8 max-w-xl font-normal">
                  {item.shortPitch}
                </p>

                <a
                  href={item.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="group/btn flex items-center gap-2 w-fit px-7 py-3.5 bg-white text-black font-bold rounded-full transition-all duration-300 hover:scale-105"
                  style={{
                    boxShadow: `0 0 20px ${item.accentColor}25`,
                  }}
                >
                  Explore Project
                  <span className="group-hover/btn:translate-x-1.5 transition-transform duration-200">
                    →
                  </span>
                </a>
              </div>
            </div>
          )}
        </div>
      ))}
    </section>
  );
}
