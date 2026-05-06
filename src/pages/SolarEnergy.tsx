import { useEffect, useRef, useState, ReactNode } from 'react';
import { 
  ArrowLeft, Download, Sun, BarChart3, Settings, 
  ShieldCheck, Building2, HardHat, ChevronLeft, ChevronRight,
  Droplets, Box, Satellite, MapPin, Leaf, TrendingDown, CheckCircle2, Zap,
  Wallet, Wrench, CloudRain, Workflow 
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, useMotionValue, useMotionValueEvent } from 'framer-motion'; 
import Navbar from "@/components/Navbar"; 
import Footer from "@/components/Footer"; 

// --- IMPORT ASSETS ---
import solarHeroImg from "@/assets/solarHeroimg.webp"; 
import secondSolarVideo from "@/assets/PopupBanner.mp4"; 
import solarVideo from "@/assets/SolarEnergy.mp4"; 

// IMPORT KEEMPAT GAMBAR CUSTOM UNTUK KARTU "WHY US"
import tdeImage from "@/assets/TDE.webp"; 
import dseImage from "@/assets/DSE.webp"; 
import sstImage from "@/assets/SST.webp"; 
import hseImage from "@/assets/HSE.webp"; 

// IMPORT GAMBAR CUSTOM UNTUK KARTU "SCENARIOS"
import cpImage from "@/assets/CP.webp"; // Commercial Properties
import uspImage from "@/assets/USP.webp"; // Utility-Scale Projects

// =========================================================================
// KOMPONEN ANIMASI FADE-IN
// =========================================================================
const FadeIn = ({ children, delay = 0, direction = 'up' }: { children: ReactNode, delay?: number, direction?: 'up' | 'left' | 'right' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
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
      className={`transition-all duration-1000 ease-out will-change-transform ${
        isVisible ? 'opacity-100 translate-x-0 translate-y-0' : `opacity-0 ${translateClass}`
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// =========================================================================
// HALAMAN UTAMA SOLAR ENERGY
// =========================================================================
const SolarEnergy = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  // --- REFERENSI FRAMER MOTION ---
  const mainScrollRef = useRef<HTMLDivElement>(null); 
  const revealSectionRef = useRef<HTMLDivElement>(null); 

  // --- REFERENSI UNTUK SLIDER SCENARIOS ---
  const scenariosSliderRef = useRef<HTMLDivElement>(null);

  // Membaca pergerakan scroll
  const { scrollYProgress } = useScroll({
    container: mainScrollRef,
    target: revealSectionRef,
    offset: ["start start", "end end"] 
  });

  // --- LOGIKA MENGUNCI ANIMASI (Hanya Maju) ---
  const lockedProgress = useMotionValue(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest > lockedProgress.get()) {
      lockedProgress.set(latest);
    }
  });

  const scale = useTransform(lockedProgress, [0, 1], [0.7, 1]); 
  const opacity = useTransform(lockedProgress, [0, 1], [0, 1]); 
  const y = useTransform(lockedProgress, [0, 1], [150, 0]); 

  useEffect(() => {
    if (mainScrollRef.current) mainScrollRef.current.scrollTo(0, 0);
  }, []);

  const images = {
    warehouse: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?q=80&w=1000&auto=format&fit=crop", 
    commercial: "https://images.unsplash.com/photo-1558442086-8ea19a79cd4d?q=80&w=1000&auto=format&fit=crop", 
    utility: "https://images.unsplash.com/photo-1509391366360-1e97d5259d52?q=80&w=1000&auto=format&fit=crop", 
  };

  // --- DATA "WHY US" ---
  const whyUsData = [
    {
      title: t('solar.whyUs.cards.expertise.title'),
      desc: t('solar.whyUs.cards.expertise.desc'),
      icons: [<Droplets key="1" className="w-8 h-8" />, <Box key="2" className="w-8 h-8" />],
      image: dseImage 
    },
    {
      title: t('solar.whyUs.cards.efficiency.title'),
      desc: t('solar.whyUs.cards.efficiency.desc'),
      icons: [<Satellite key="1" className="w-8 h-8" />, <MapPin key="2" className="w-8 h-8" />],
      image: tdeImage 
    },
    {
      title: t('solar.whyUs.cards.safety.title'),
      desc: t('solar.whyUs.cards.safety.desc'),
      icons: [<ShieldCheck key="1" className="w-8 h-8" />, <HardHat key="2" className="w-8 h-8" />],
      image: hseImage 
    },
    {
      title: t('solar.whyUs.cards.sustainability.title'),
      desc: t('solar.whyUs.cards.sustainability.desc'),
      icons: [<Leaf key="1" className="w-8 h-8" />, <Sun key="2" className="w-8 h-8" />],
      image: sstImage 
    }
  ];

  // --- FUNGSI SLIDER UNTUK SCENARIOS (Adaptasi dari Services.tsx) ---
  const slideScenarios = (direction: 'left' | 'right') => {
    if (scenariosSliderRef.current && scenariosSliderRef.current.children.length > 0) {
      // Hitung persis 1 lebar kartu ditambah gap-6 (24px)
      const cardWidth = scenariosSliderRef.current.children[0].clientWidth;
      const scrollAmount = cardWidth + 24; 
      
      scenariosSliderRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  // --- DATA UNTUK SLIDER SCENARIOS ---
  const scenariosData = [
    {
      image: images.warehouse,
      title: t('solar.scenarios.cards.industrial.title'),
      description: t('solar.scenarios.cards.industrial.desc')
    },
    {
      image: cpImage, 
      title: t('solar.scenarios.cards.commercial.title'),
      description: t('solar.scenarios.cards.commercial.desc')
    },
    {
      image: uspImage, 
      title: t('solar.scenarios.cards.utility.title'),
      description: t('solar.scenarios.cards.utility.desc')
    }
  ];

  // --- DATA UNTUK SECTION OBJECTIONS (Holding Back) ---
  const objectionsData = [
    {
      icon: Wallet,
      color: "orange",
      objection: t('solar.objections.cards.cost.objection'),
      rebuttal: t('solar.objections.cards.cost.rebuttal')
    },
    {
      icon: Wrench,
      color: "blue",
      objection: t('solar.objections.cards.maintenance.objection'),
      rebuttal: t('solar.objections.cards.maintenance.rebuttal')
    },
    {
      icon: CloudRain,
      color: "cyan",
      objection: t('solar.objections.cards.weather.objection'),
      rebuttal: t('solar.objections.cards.weather.rebuttal')
    },
    {
      icon: Workflow,
      color: "green",
      objection: t('solar.objections.cards.disruption.objection'),
      rebuttal: t('solar.objections.cards.disruption.rebuttal')
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'orange': return { icon: 'text-orange-400', border: 'hover:border-orange-500', bg: 'group-hover:bg-orange-950', shadow: 'hover:shadow-orange-950/30' };
      case 'blue': return { icon: 'text-blue-400', border: 'hover:border-blue-500', bg: 'group-hover:bg-blue-950', shadow: 'hover:shadow-blue-950/30' };
      case 'cyan': return { icon: 'text-cyan-400', border: 'hover:border-cyan-500', bg: 'group-hover:bg-cyan-950', shadow: 'hover:shadow-cyan-950/30' };
      case 'green': return { icon: 'text-green-400', border: 'hover:border-green-500', bg: 'group-hover:bg-green-950', shadow: 'hover:shadow-green-950/30' };
      default: return { icon: 'text-gray-400', border: 'hover:border-gray-500', bg: 'group-hover:bg-gray-950', shadow: 'hover:shadow-gray-950/30' };
    }
  };

  return (
    <div 
      ref={mainScrollRef}
      id="main-scroll" 
      className="w-full h-screen overflow-y-scroll snap-none md:snap-y md:snap-mandatory font-sans bg-[#0f172a] text-white"
    >
      <Navbar />

      <main className="flex-grow"> 
        
        {/* --- SECTION 0: VIDEO TOP --- */}
        <section id="hero" className="md:snap-start relative w-full h-screen overflow-hidden">
          <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
            <source src={solarVideo} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/40" />
          
          <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
            <FadeIn direction="up">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                {t('solar.videoHero.title')}
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto">
                {t('solar.videoHero.desc')}
              </p>
            </FadeIn>
            
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
              <div className="w-1 h-12 bg-gradient-to-b from-orange-500 to-transparent rounded-full" />
            </div>
          </div>
        </section>

        {/* --- SECTION 1: HERO/ABOUT --- */}
        <section id="about" className="md:snap-start relative w-full min-h-screen flex flex-col justify-center px-6 md:px-12 py-24 md:py-32 overflow-hidden bg-[#0f172a]">
          <div className="max-w-7xl mx-auto w-full">
            <FadeIn direction="left" delay={100}>
            <button 
              onClick={() => navigate('/')} 
              className="flex items-center text-gray-400 hover:text-white transition-colors mb-10 md:mb-8 text-base md:text-lg font-medium mt-4 md:mt-0"
            >
              <ArrowLeft className="w-5 h-5 md:w-6 md:h-6 mr-2 md:mr-3" />
              {t('solar.back')}
            </button>
            
            </FadeIn>

            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="w-full lg:w-3/5 order-2 lg:order-1">
                <FadeIn direction="left" delay={200}>
                  <div className="flex items-center gap-2 mb-4">
                    <Sun className="w-6 h-6 text-orange-500" />
                    <h2 className="text-orange-500 font-semibold text-xl tracking-wide">{t('solar.hero.tag')}</h2>
                  </div>
                </FadeIn>
                <FadeIn direction="left" delay={400}>
                  <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                    {t('solar.hero.title1')}<br/>
                    <span className="text-gray-300">{t('solar.hero.title2')}</span>
                  </h1>
                </FadeIn>
                <FadeIn direction="left" delay={600}>
                  <p className="text-gray-400 text-base md:text-lg mb-8 leading-relaxed max-w-2xl">
                    {t('solar.hero.desc')}
                  </p>
                </FadeIn>
                <FadeIn direction="left" delay={800}>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <a 
                      href="https://wa.me/6281181221929?text=Halo%20PT.%20Cakrawala%20Sejahtera,%20saya%20ingin%20berkonsultasi%20mengenai%20Solar%20Energy" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-bold transition duration-300"
                    >
                       {t('solar.hero.btnConsult')}
                    </a>
                    <button className="inline-flex items-center justify-center text-gray-300 font-semibold hover:text-orange-400 transition-colors group px-6 py-3">
                      {t('solar.hero.btnDownload')} <Download className="w-5 h-5 ml-2" />
                    </button>
                  </div>
                </FadeIn>
              </div>
              
              <div className="w-full lg:w-2/5 order-1 lg:order-2">
                <FadeIn direction="right" delay={300}>
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-800">
                    <img src={solarHeroImg} alt="Solar Hero" loading="lazy" className="w-full h-[350px] md:h-[450px] object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/70 via-transparent to-transparent" />
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* --- SECTION 2: TRANSITION REVEAL --- */}
        <section ref={revealSectionRef} className="md:snap-start relative w-full h-[130vh] bg-[#0f172a]">
        <div className="sticky top-0 w-full h-screen flex items-center justify-center overflow-hidden">
          <motion.div 
            style={{ scale, opacity, y }}
            className="relative w-[90%] max-w-7xl aspect-video rounded-3xl overflow-hidden shadow-2xl bg-[#0f172a]"
          >
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-full object-cover"
            >
              <source src={secondSolarVideo} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/50" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              <FadeIn direction="up" delay={300}>
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight">
                  {t('solar.reveal.title')}
                </h2>
                <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
                  {t('solar.reveal.desc')}
                </p>
              </FadeIn>
            </div>
          </motion.div>
        </div>
        </section>

        {/* --- SECTION 3: MENGAPA MEMILIH KAMI (WHY US) --- */}
        <section className="md:snap-start w-full min-h-[90vh] flex flex-col justify-center bg-[#0f172a] px-6 md:px-12 py-20 text-white relative overflow-hidden border-y border-gray-800/60">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-orange-500/5 blur-[120px] rounded-full pointer-events-none"></div>

          <div className="max-w-7xl mx-auto w-full relative z-10">
            <FadeIn direction="up">
              <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-semibold mb-6">
                    <ShieldCheck className="w-4 h-4" /> Excellence Assured
                  </div>
                  <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
                    {t('solar.whyUs.title')}
                  </h2>
                </div>
              </div>
            </FadeIn>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {whyUsData.map((item, index) => (
                <FadeIn key={index} direction="up" delay={150 * (index + 1)}>
                  <div className="group relative flex flex-col justify-between p-8 md:p-10 h-[340px] rounded-[2rem] bg-[#1e293b]/40 border border-gray-700/50 hover:border-orange-500/40 transition-all duration-700 overflow-hidden shadow-2xl">

                    <div className="absolute inset-0 z-0 overflow-hidden rounded-[2rem]">
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        loading="lazy"
                        className="w-full h-full object-cover opacity-40 group-hover:opacity-70 grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/60 to-transparent"></div>
                    </div>

                    <div className="relative z-10 flex items-center gap-4 mb-8">
                      <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gray-800/80 border border-gray-600/50 shadow-inner group-hover:bg-orange-500/20 group-hover:border-orange-500/50 transition-all duration-500 text-gray-300 group-hover:text-orange-400">
                        {item.icons[0]}
                      </div>
                      <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#0f172a]/80 border border-gray-700/50 text-gray-500 transition-all duration-500 group-hover:text-gray-300">
                        {item.icons[1]}
                      </div>
                    </div>

                    <div className="relative z-10 mt-auto transform transition-transform duration-500 group-hover:-translate-y-2">
                      <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 tracking-wide group-hover:text-orange-50 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-gray-400 text-sm md:text-base leading-relaxed group-hover:text-gray-300 transition-colors">
                        {item.desc}
                      </p>
                    </div>

                    <div className="absolute top-0 left-10 right-10 h-[2px] bg-gradient-to-r from-transparent via-orange-500/0 to-transparent group-hover:via-orange-500/60 transition-all duration-700 z-10"></div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* --- SECTION 4: CORPORATE MODERN OBJECTIONS --- */}
        <section className="md:snap-start w-full min-h-screen flex flex-col justify-center bg-[#111c30] px-6 md:px-12 py-24 border-t border-gray-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-blue-900/10 blur-[150px] rounded-full pointer-events-none"></div>
          
          <div className="max-w-7xl mx-auto w-full relative z-10">
            <FadeIn direction="up">
              <div className="text-center mb-20 max-w-3xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight tracking-tight">
                  {t('solar.objections.title1')} <br className="hidden sm:block"/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-yellow-200 to-blue-400">
                    {t('solar.objections.highlight')}
                  </span>
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  {t('solar.objections.desc')}
                </p>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {objectionsData.map((item, index) => {
                const IconComponent = item.icon;
                const colors = getColorClasses(item.color);
                
                return (
                  <FadeIn key={index} direction="up" delay={200 * (index + 1)}>
                    <div className={`group relative bg-[#1e293b]/80 border border-gray-700/50 p-8 rounded-3xl transition-all duration-500 hover:-translate-y-2 ${colors.border} ${colors.shadow} flex flex-col h-full`}>
                      <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent group-hover:via-current transition-all duration-500 opacity-50"></div>

                      <div className="flex items-center gap-6 mb-8">
                        <div className={`w-16 h-16 shrink-0 bg-[#0f172a] rounded-2xl flex items-center justify-center border border-gray-700/50 transition-colors duration-500 ${colors.bg}`}>
                          <IconComponent className={`w-8 h-8 ${colors.icon} transition-transform duration-500 group-hover:scale-110`} />
                        </div>
                        <h3 className="text-2xl font-bold text-white leading-snug tracking-tight flex-grow">
                          "{item.objection}"
                        </h3>
                      </div>
                      
                      <p className="text-gray-300 text-base leading-relaxed flex-grow font-normal opacity-90">
                        {item.rebuttal}
                      </p>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* --- SECTION 5.5: ROI & ENERGY INDEPENDENCE CTA --- */}
        <section className="md:snap-start w-full min-h-screen flex flex-col justify-center px-6 md:px-12 py-20 bg-[#0f172a] relative overflow-hidden border-t border-gray-800">
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-[10%] -left-[10%] w-[40%] h-[40%] bg-orange-500/10 blur-[100px] rounded-full"></div>
          </div>

          <div className="max-w-7xl mx-auto w-full relative z-10">
            <div className="flex flex-col lg:flex-row gap-12 items-center">
              
              <div className="w-full lg:w-1/2">
                <FadeIn direction="up">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-900/30 border border-blue-500/30 text-blue-400 text-sm font-semibold mb-6">
                    <Zap className="w-4 h-4" /> {t('solar.roiCta.tag')}
                  </div>
                  
                  <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6 tracking-tight">
                    {t('solar.roiCta.title1')} <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">{t('solar.roiCta.highlight1')}</span> {t('solar.roiCta.title2')} <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-300">{t('solar.roiCta.highlight2')}</span>
                  </h2>
                  
                  <p className="text-gray-400 text-lg mb-8 leading-relaxed pr-0 md:pr-8">
                    {t('solar.roiCta.desc')}
                  </p>
                  
                  <ul className="space-y-4 mb-10">
                    {[
                      t('solar.roiCta.list.item1'),
                      t('solar.roiCta.list.item2'),
                      t('solar.roiCta.list.item3'),
                      t('solar.roiCta.list.item4')
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-blue-500 shrink-0" />
                        <span className="text-gray-300 font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>

                </FadeIn>
              </div>

              <div className="w-full lg:w-1/2">
                <FadeIn direction="left" delay={300}>
                  <div className="relative bg-[#1e293b]/80 border border-gray-700/50 rounded-3xl p-8 md:p-10 shadow-2xl">
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-500 via-cyan-400 to-orange-500 rounded-t-3xl"></div>
                    
                    <h3 className="text-2xl font-bold text-white mb-8">{t('solar.roiCta.impact.title')}</h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                      <div className="bg-[#0f172a] rounded-2xl p-6 border border-gray-800 shadow-inner">
                        <TrendingDown className="w-8 h-8 text-green-400 mb-4" />
                        <div className="text-3xl md:text-4xl font-black text-white mb-2">{t('solar.roiCta.impact.stat1Val')}</div>
                        <div className="text-sm text-gray-400 font-medium leading-snug">
                          {t('solar.roiCta.impact.stat1LabelLine1')} <br/>{t('solar.roiCta.impact.stat1LabelLine2')}
                        </div>
                      </div>
                      <div className="bg-[#0f172a] rounded-2xl p-6 border border-gray-800 shadow-inner">
                        <Zap className="w-8 h-8 text-orange-400 mb-4" />
                        <div className="text-3xl md:text-4xl font-black text-white mb-2">{t('solar.roiCta.impact.stat2Val')}</div>
                        <div className="text-sm text-gray-400 font-medium leading-snug">
                          {t('solar.roiCta.impact.stat2LabelLine1')} <br/>{t('solar.roiCta.impact.stat2LabelLine2')}
                        </div>
                      </div>
                    </div>

                    <div className="bg-blue-950/40 rounded-2xl p-6 border border-blue-500/20">
                      <h4 className="font-semibold text-blue-300 mb-2 flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5" /> {t('solar.roiCta.security.title')}
                      </h4>
                      <p className="text-sm text-blue-100/70 leading-relaxed">
                        {t('solar.roiCta.security.desc')}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              </div>

            </div>
          </div>
        </section>

        {/* --- SECTION 6: SCENARIOS --- */}
        <section id="services" className="md:snap-start w-full min-h-screen flex flex-col justify-center bg-[#111c30] border-t border-gray-800/60 py-20 overflow-hidden relative">
          <div className="absolute top-1/4 left-0 w-1/3 h-1/3 bg-blue-600/5 blur-[150px] rounded-full pointer-events-none"></div>

          <div className="container px-4 mx-auto mb-12 relative z-10">
            <FadeIn direction="up">
              <div className="text-center max-w-3xl mx-auto flex flex-col items-center">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold mb-6">
                  <Building2 className="w-4 h-4" /> Deployment Scales
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
                  {t('solar.scenarios.title')}
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  {t('solar.scenarios.desc')}
                </p>
              </div>
            </FadeIn>
          </div>

          <FadeIn direction="up" delay={200}>
            <div className="relative max-w-[95rem] mx-auto px-4 md:px-8 z-10">
              
              {/* Tombol Kiri */}
              <button 
                onClick={() => slideScenarios('left')}
                className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 z-20 bg-white/90 md:hover:bg-white active:bg-gray-200 text-gray-800 p-3 rounded-md shadow-lg transition-all hidden md:block"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Container Slider */}
              <div 
                ref={scenariosSliderRef}
                className="flex gap-6 overflow-x-auto scroll-smooth pb-10 pt-4 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
              >
                {scenariosData.map((scenario, index) => (
                  <div 
                    key={index}
                    className="relative shrink-0 w-[85vw] md:w-[70vw] lg:w-[50vw] max-w-[900px] h-[450px] md:h-[500px] lg:h-[550px] rounded-2xl overflow-hidden shadow-2xl group cursor-grab active:cursor-grabbing snap-center border border-gray-700/30"
                  >
                    {/* Gambar */}
                    <img 
                      src={scenario.image} 
                      alt={scenario.title} 
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover md:group-hover:scale-105 transition-transform duration-700"
                    />
                    
                    {/* Efek Gradien Hitam */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />

                    {/* Konten Text & Tombol */}
                    <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 pr-16 md:pr-24">
                      <h3 className="text-3xl md:text-5xl font-bold text-white mb-3 drop-shadow-md">
                        {scenario.title}
                      </h3>
                      <p className="text-base md:text-lg text-white/90 mb-8 max-w-2xl drop-shadow-md">
                        {scenario.description}
                      </p>

                      <div className="flex flex-col sm:flex-row gap-4">
                        <a 
                          href="https://wa.me/6281181221929?text=Halo%20PT.%20Cakrawala%20Sejahtera,%20saya%20ingin%20berkonsultasi%20mengenai%20project%20Solar%20Energy"
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="bg-[#3b82f6] md:hover:bg-blue-600 active:bg-blue-800 text-white font-semibold py-3 px-8 rounded-md transition-colors w-full sm:w-auto text-center inline-block"
                        >
                          {t('solar.scenarios.btnDiscuss')}
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Tombol Kanan */}
              <button 
                onClick={() => slideScenarios('right')}
                className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 z-20 bg-white/90 md:hover:bg-white active:bg-gray-200 text-gray-800 p-3 rounded-md shadow-lg transition-all hidden md:block"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

            </div>
          </FadeIn>
        </section>

      </main>

      {/* FOOTER NGGAK USAH PAKE SNAP */}
      <div id="footer-section" className="md:snap-start bg-slate-900 flex flex-col justify-end">
        <Footer />
      </div>
      
    </div>
  );
};

export default SolarEnergy;