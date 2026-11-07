import { useEffect, useState } from "react";
import AboutMe from "../components/AboutMe";
import AwwwardsRecognition from "../components/AwwwardsRecognition";
import IITCertification from "../components/IITCertification";
import Comparison from "../components/Comparison";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import PremiumScroll from "../components/PremiumScroll";
import Pricing from "../components/Pricing";
import Process from "../components/Process";
import SeoMidnapore from "../components/SeoMidnapore";
import Testimonials from "../components/Testimonials";
import TrustMetrics from "../components/TrustMetrics";
import WhatIBuild from "../components/WhatIBuild";
import WorksTunnel from "../components/WorksTunnel";
import FloatingNav from "../components/FloatingNav";
import { Terms, Privacy, Refund } from "../components/Policies";

export default function Home() {
  const [pageParam, setPageParam] = useState(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      return urlParams.get("page");
    }
    return null;
  });

  useEffect(() => {
    const handlePopState = () => {
      const urlParams = new URLSearchParams(window.location.search);
      setPageParam(urlParams.get("page"));
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Intercept render if a specialized gateway path matches
  if (pageParam === "terms") return <Terms />;
  if (pageParam === "privacy") return <Privacy />;
  if (pageParam === "refund") return <Refund />;

  return (
    <main className="bg-zinc-950 min-h-screen text-white">
      <PremiumScroll />
      <FloatingNav />

      {/* 01 // HOME */}
      <section id="home" aria-label="Home">
        <Hero />
      </section>

      {/* 02 // ABOUT */}
      <section id="about" aria-label="About" className="relative">
        <div id="process">
          <Process />
        </div>
        <div id="about-me">
          <AboutMe />
        </div>
        <Comparison />
        <TrustMetrics />
        <AwwwardsRecognition />
        <IITCertification />
      </section>

      {/* 03 // WORK */}
      <section id="work" aria-label="Work" className="relative">
        <WorksTunnel />
      </section>

      {/* 04 // OUR SERVICES (includes all after work and before footer) */}
      <section id="services" aria-label="Our Services" className="relative">
        <div id="testimonials">
          <Testimonials />
        </div>
        <div id="pricing">
          <Pricing />
        </div>
        <div id="what-i-build">
          <WhatIBuild />
        </div>
        <SeoMidnapore />
        <div id="faq">
          <FAQ />
        </div>
      </section>

      {/* 05 // FOOTER */}
      <section id="footer" aria-label="Footer" className="relative">
        <Footer />
      </section>
    </main>
  );
}
