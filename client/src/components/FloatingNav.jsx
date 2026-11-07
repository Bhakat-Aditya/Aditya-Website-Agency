import { useState, useEffect, useRef, useCallback } from "react";
import gsap from "gsap";

const NAV_ITEMS = [
  {
    id: "home",
    number: "01",
    label: "Home",
    caption: "Hero & Introduction",
    target: "#home",
    subLinks: [],
  },
  {
    id: "about",
    number: "02",
    label: "About",
    caption: "Process, Story & Lead Dev",
    target: "#about",
    subLinks: [
      { label: "Process", target: "#process" },
      { label: "About Me", target: "#about-me" },
    ],
  },
  {
    id: "work",
    number: "03",
    label: "Work",
    caption: "Interactive 3D Projects Tunnel",
    target: "#work",
    subLinks: [
      { label: "50+ Projects", target: "#work" },
    ],
  },
  {
    id: "services",
    number: "04",
    label: "Our Services",
    caption: "Solutions, Plans, Reviews & FAQ",
    target: "#services",
    subLinks: [
      { label: "Plans", target: "#pricing" },
      { label: "What I Build", target: "#what-i-build" },
      { label: "Testimonials", target: "#testimonials" },
      { label: "FAQ", target: "#faq" },
    ],
  },
  {
    id: "footer",
    number: "05",
    label: "Footer",
    caption: "Contact & Free Consultation",
    target: "#footer",
    subLinks: [
      { label: "Let's Talk", target: "#footer" },
    ],
  },
];

export default function FloatingNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const menuRef = useRef(null);
  const backdropRef = useRef(null);
  const buttonRef = useRef(null);

  // 1. Detect currently active section on scroll
  useEffect(() => {
    const sectionIds = ["home", "about", "work", "services", "footer"];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.35;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (scrollPosition >= top - 80) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 2. Animate Menu In/Out with GSAP
  useEffect(() => {
    if (isOpen) {
      if (backdropRef.current) {
        gsap.fromTo(
          backdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.3, ease: "power2.out" }
        );
      }

      if (menuRef.current) {
        gsap.fromTo(
          menuRef.current,
          {
            scale: 0.75,
            opacity: 0,
            y: 35,
            x: 10,
            transformOrigin: "bottom right",
          },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            x: 0,
            duration: 0.45,
            ease: "back.out(1.5)",
          }
        );

        gsap.fromTo(
          ".nav-menu-item",
          { opacity: 0, y: 15 },
          {
            opacity: 1,
            y: 0,
            duration: 0.35,
            stagger: 0.05,
            ease: "power3.out",
            delay: 0.08,
          }
        );
      }
    }
  }, [isOpen]);

  // 3. Smooth Close Handler
  const handleClose = useCallback(() => {
    if (!isOpen) return;

    if (backdropRef.current && menuRef.current) {
      gsap.to(backdropRef.current, {
        opacity: 0,
        duration: 0.25,
        ease: "power2.in",
      });

      gsap.to(menuRef.current, {
        scale: 0.85,
        opacity: 0,
        y: 20,
        duration: 0.25,
        ease: "power2.in",
        onComplete: () => {
          setIsOpen(false);
        },
      });
    } else {
      setIsOpen(false);
    }
  }, [isOpen]);

  // 4. Close on ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        handleClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleClose]);

  // 5. Navigate to Dedicated Section
  const handleNavigate = (targetSelector) => {
    handleClose();

    // Small delay to let closing animation start smoothly
    setTimeout(() => {
      const targetEl = document.querySelector(targetSelector);
      if (!targetEl) return;

      if (window.lenis) {
        window.lenis.scrollTo(targetEl, {
          offset: -10,
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      } else {
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    }, 150);
  };

  return (
    <>
      {/* ── BACKDROP OVERLAY ────────────────────────────────────── */}
      {isOpen && (
        <div
          ref={backdropRef}
          onClick={handleClose}
          className="fixed inset-0 z-[9988] bg-black/60 backdrop-blur-sm transition-opacity"
          aria-hidden="true"
        />
      )}

      {/* ── EXPANDING FLOATING MENU ─────────────────────────────── */}
      {isOpen && (
        <div
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Section Navigation"
          className="fixed bottom-24 right-5 sm:bottom-28 sm:right-8 z-[9989] w-[calc(100vw-2.5rem)] max-w-[390px] sm:max-w-[430px] max-h-[82vh] flex flex-col bg-zinc-950/95 backdrop-blur-2xl border border-white/15 rounded-[2rem] p-5 sm:p-6 shadow-[0_25px_70px_rgba(0,0,0,0.9),0_0_35px_rgba(245,158,11,0.15)] overflow-hidden"
        >
          {/* Subtle Ambient Background Gradients */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-56 h-56 bg-amber-500/15 rounded-full blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 w-56 h-56 bg-indigo-500/10 rounded-full blur-3xl"
          />

          {/* Menu Header */}
          <div className="relative z-10 flex items-center justify-between pb-3.5 mb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              <span className="font-mono text-[10px] tracking-[0.22em] text-zinc-400 uppercase font-semibold">
                Menu // Navigation
              </span>
            </div>
            <span className="font-mono text-[9px] tracking-widest text-zinc-400 uppercase bg-white/5 border border-white/10 px-2 py-0.5 rounded-full">
              ESC to close
            </span>
          </div>

          {/* Categories List */}
          <div className="relative z-10 flex-1 overflow-y-auto space-y-1.5 pr-1 py-1 -mr-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <div
                  key={item.id}
                  className={`nav-menu-item group relative rounded-2xl p-2.5 sm:p-3 transition-all duration-300 border ${
                    isActive
                      ? "bg-amber-500/10 border-amber-500/40 shadow-[0_0_20px_rgba(245,158,11,0.15)]"
                      : "bg-white/[0.02] border-white/5 hover:bg-white/[0.06] hover:border-white/20"
                  }`}
                >
                  {/* Main Category Click Area */}
                  <button
                    type="button"
                    onClick={() => handleNavigate(item.target)}
                    className="w-full text-left flex items-center justify-between cursor-hover"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-xs font-bold tracking-wider transition-colors duration-200 ${
                          isActive
                            ? "text-amber-400"
                            : "text-zinc-400 group-hover:text-amber-400"
                        }`}
                      >
                        {item.number}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3
                            className={`text-base sm:text-lg font-black tracking-tight uppercase transition-colors duration-200 ${
                              isActive
                                ? "text-amber-300"
                                : "text-white group-hover:text-amber-300"
                            }`}
                          >
                            {item.label}
                          </h3>
                          {isActive && (
                            <span className="font-mono text-[9px] font-bold tracking-wider uppercase px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 border border-amber-400/30">
                              Active
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-zinc-400 tracking-wide">
                          {item.caption}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? "bg-amber-400 text-black shadow-[0_0_12px_rgba(245,158,11,0.6)]"
                          : "bg-white/5 text-zinc-400 group-hover:bg-amber-400 group-hover:text-black group-hover:translate-x-0.5"
                      }`}
                    >
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                        />
                      </svg>
                    </div>
                  </button>

                  {/* Sub-section quick chips (especially useful for Services & About) */}
                  {item.subLinks.length > 0 && (
                    <div className="mt-2.5 pt-2 border-t border-white/5 flex flex-wrap gap-1.5 pl-6 sm:pl-7">
                      {item.subLinks.map((sub, sIdx) => (
                        <button
                          key={sIdx}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleNavigate(sub.target);
                          }}
                          className="cursor-hover font-mono text-[10px] tracking-wider uppercase px-2 py-0.5 rounded-md bg-white/5 hover:bg-amber-400/20 text-zinc-400 hover:text-amber-300 border border-white/5 hover:border-amber-400/30 transition-all duration-200"
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Menu Bottom Meta */}
          <div className="relative z-10 pt-3.5 mt-2 border-t border-white/10 flex items-center justify-between text-zinc-400">
            <a
              href="tel:+919476477956"
              className="font-mono text-[10.5px] tracking-wider text-amber-400/90 hover:text-amber-300 transition-colors cursor-hover flex items-center gap-1.5"
            >
              <svg
                className="w-3 h-3"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                />
              </svg>
              +91 94764 77956
            </a>
            <span className="font-mono text-[9px] tracking-widest text-zinc-400 uppercase">
              Free Consult
            </span>
          </div>
        </div>
      )}

      {/* ── LOWER RIGHT CORNER NAVIGATION BUTTON ────────────────── */}
      <div className="fixed bottom-6 right-5 sm:bottom-8 sm:right-8 z-[9990]">
        <button
          ref={buttonRef}
          type="button"
          onClick={() => {
            if (isOpen) {
              handleClose();
            } else {
              setIsOpen(true);
            }
          }}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          className={`cursor-hover group relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full backdrop-blur-xl border transition-all duration-300 shadow-[0_10px_35px_rgba(0,0,0,0.7)] ${
            isOpen
              ? "bg-zinc-900 border-amber-400/80 shadow-[0_0_30px_rgba(245,158,11,0.5)] scale-105"
              : "bg-zinc-950/85 border-white/20 hover:border-amber-400/60 hover:shadow-[0_0_25px_rgba(245,158,11,0.35)] hover:scale-105"
          }`}
        >
          {/* Animated Ambient Ring */}
          <div
            aria-hidden="true"
            className={`absolute -inset-[2px] rounded-full bg-gradient-to-r from-amber-500/30 via-yellow-400/40 to-amber-600/30 blur-sm transition-opacity duration-300 ${
              isOpen ? "opacity-100 animate-pulse" : "opacity-0 group-hover:opacity-100"
            }`}
          />

          {/* Three-Line Hamburger / Morphing 'X' Icon */}
          <div
            aria-hidden="true"
            className="relative z-10 w-6 h-5 flex flex-col justify-between items-center pointer-events-none"
          >
            {/* Top Line */}
            <span
              className={`w-6 h-[2.2px] rounded-full transition-all duration-300 ease-out origin-center ${
                isOpen
                  ? "bg-amber-400 translate-y-[9px] rotate-45"
                  : "bg-white group-hover:bg-amber-300"
              }`}
            />
            {/* Middle Line */}
            <span
              className={`h-[2.2px] rounded-full transition-all duration-200 ease-out ${
                isOpen
                  ? "opacity-0 -translate-x-3 w-4"
                  : "w-4 bg-white/80 group-hover:w-6 group-hover:bg-amber-300"
              }`}
            />
            {/* Bottom Line */}
            <span
              className={`w-6 h-[2.2px] rounded-full transition-all duration-300 ease-out origin-center ${
                isOpen
                  ? "bg-amber-400 -translate-y-[9px] -rotate-45"
                  : "bg-white group-hover:bg-amber-300"
              }`}
            />
          </div>
        </button>
      </div>
    </>
  );
}

