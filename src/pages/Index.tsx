import { useEffect, useRef, useState, ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import VisionMission from "@/components/VisionMission";
import CoreValues from "@/components/CoreValues";
import WhyChooseUs from "@/components/WhyChooseUs";
import Services from "@/components/Services";
import Footer from "@/components/Footer";

// =========================================================================
// KOMPONEN ANIMASI FADE-IN (RAM HEMAT)
// =========================================================================
const FadeIn = ({ children, delay = 0, direction = 'up' }: { children: ReactNode, delay?: number, direction?: 'up' | 'left' | 'right' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Biar ngerender sekali doang
        }
      },
      { threshold: 0.15 } 
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  let translateClass = 'translate-y-12'; 
  if (direction === 'left') translateClass = '-translate-x-12';
  if (direction === 'right') translateClass = 'translate-x-12';

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out w-full will-change-transform ${
        isVisible ? 'opacity-100 translate-x-0 translate-y-0' : `opacity-0 ${translateClass}`
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// =========================================================================
// HALAMAN UTAMA (INDEX / HOME) - PAKE SNAP & FOOTER AMAN DARI LAG
// =========================================================================
const Index = () => {
  useEffect(() => {
    const container = document.getElementById("main-scroll");
    if (container) container.scrollTo(0, 0);
    else window.scrollTo(0, 0);
  }, []);

  return (
    <div id="main-scroll" className="w-full h-screen overflow-y-scroll snap-none md:snap-y md:snap-mandatory scroll-smooth font-sans bg-white text-gray-900 selection:bg-orange-500 selection:text-white">
      
      <Navbar />

      <section id="hero" className="md:snap-start relative w-full min-h-screen">
        <Hero />
      </section>

      <section id="about" className="md:snap-start relative w-full min-h-screen flex flex-col justify-center pt-20 pb-8 overflow-hidden">
        <FadeIn direction="up">
          <About />
        </FadeIn>
      </section>

      <section id="vision" className="md:snap-start relative w-full min-h-screen flex flex-col justify-center pt-20 pb-8 overflow-hidden">
        <FadeIn direction="up">
          <VisionMission />
        </FadeIn>
      </section>

      <section id="core-values" className="md:snap-start relative w-full min-h-screen flex flex-col justify-center pt-20 pb-8 overflow-hidden bg-gray-50/50">
        <FadeIn direction="up">
          <CoreValues />
        </FadeIn>
      </section>

      <section id="why-choose-us" className="md:snap-start relative w-full min-h-screen flex flex-col justify-center pt-20 pb-8 overflow-hidden bg-white">
        <FadeIn direction="up">
          <WhyChooseUs />
        </FadeIn>
      </section>

      <section id="services" className="md:snap-start relative w-full min-h-screen flex flex-col justify-center pt-20 pb-8 overflow-hidden bg-gray-50/50">
        <FadeIn direction="up">
          <Services />
        </FadeIn>
      </section>

      {/* FOOTER NGGAK USAH PAKE SNAP BIAR NGGAK NYANGKUT/NGELAG */}
      <div className="md:snap-start bg-slate-900 flex flex-col justify-end">
        <Footer />
      </div>

    </div>
  );
};

export default Index;