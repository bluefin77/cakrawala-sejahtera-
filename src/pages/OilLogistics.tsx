import { useEffect, useRef, useState, ReactNode } from "react";
import { ArrowLeft, Truck, ShieldCheck, Map, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// --- IMPORT GAMBAR ASLI ANDA ---
import oilHeroImg from "@/assets/oil-truck.webp"; 
// IMPORT GAMBAR OIL TRANSPORT TRUCKS BARU DI SINI
import oilTruck from "@/assets/OTT.webp"; 
import mineralTransport from "@/assets/mineral-transport.webp"; 

const FadeIn = ({ children, delay = 0, direction = 'up' }: { children: ReactNode, delay?: number, direction?: 'up' | 'left' | 'right' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.2 } 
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
      className={`transition-all duration-1000 ease-out ${
        isVisible ? 'opacity-100 translate-x-0 translate-y-0' : `opacity-0 ${translateClass}`
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const OilLogistics = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    const container = document.getElementById("main-scroll");
    if (container) {
      container.scrollTo(0, 0);
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <div id="main-scroll" className="w-full h-screen overflow-y-scroll snap-none md:snap-y md:snap-mandatory scroll-smooth font-sans bg-[#0a0f18] text-white selection:bg-orange-500 selection:text-white">
      <Navbar />

      {/* --- SECTION 1: HERO (Diberikan id="hero") --- */}
      <section id="hero" className="md:snap-start relative w-full min-h-screen flex items-center py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 to-transparent pointer-events-none" />
        
        <div className="container relative z-10 mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center gap-12">
          
          <div className="w-full lg:w-1/2 mt-4 lg:mt-0 relative group perspective">
            <FadeIn direction="left" delay={200}>
               <div className="relative w-full aspect-video md:aspect-square lg:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/20 border border-white/10 transform transition-transform duration-700 hover:rotate-y-6">
                  <img 
                    src={oilHeroImg} 
                    alt={t('divisions.oil')} 
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f18] via-[#0a0f18]/20 to-transparent" />
               </div>
            </FadeIn>
          </div>

          <div className="w-full lg:w-1/2 flex flex-col items-start">
            <FadeIn direction="up" delay={100}>
              <button 
  onClick={() => navigate('/')} 
  className="flex items-center text-gray-400 hover:text-white transition-colors mb-10 md:mb-8 text-base md:text-lg font-medium mt-4 md:mt-0"
>
  <ArrowLeft className="w-5 h-5 md:w-6 md:h-6 mr-2 md:mr-3" />
  {t('solar.back')}
</button>
            </FadeIn>
            
            <FadeIn direction="up" delay={200}>
              <h2 className="text-xl md:text-2xl font-medium text-blue-400 mb-4 tracking-wide">
                {t('divisions.oil')}
              </h2>
            </FadeIn>
            
            <FadeIn direction="up" delay={400}>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8 max-w-xl">
                {t('oilLogistics.heroTitle')}
              </h1>
            </FadeIn>
            
            <FadeIn direction="up" delay={600}>
              <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-lg mb-8">
                {t('oilLogistics.heroDesc')}
              </p>
            </FadeIn>

            <FadeIn direction="up" delay={800}>
              <a href="#" className="flex items-center gap-2 text-sm font-medium hover:text-blue-400 transition-colors border-b border-transparent hover:border-blue-400 pb-1">
                {t('oilLogistics.download')} <Download size={16} />
              </a>
            </FadeIn>
          </div>
        </div>

        <div className="absolute bottom-10 left-12 hidden md:flex flex-col items-center gap-2 text-white/50 animate-pulse">
            <div className="w-6 h-10 border border-white/30 rounded-full flex justify-center p-1">
                <div className="w-1 h-2 bg-white/50 rounded-full animate-bounce" />
            </div>
            <span className="text-xs tracking-widest uppercase">{t('oilLogistics.scroll')}</span>
        </div>
      </section>

      {/* --- SECTION 2: GRID FITUR (Diberikan id="about") --- */}
      <section id="about" className="md:snap-start relative w-full min-h-screen py-24 flex flex-col justify-center border-t border-white/5 bg-[#0a0f18]">
        <div className="container mx-auto px-6 lg:px-12">
          
          <FadeIn direction="up">
            <div className="text-center mb-16">
               <div className="flex items-center justify-center gap-3 mb-4">
                   <div className="w-3 h-3 rounded-full bg-blue-500" />
                   <span className="text-lg text-white/80 font-medium">{t('oilLogistics.badge')}</span>
               </div>
               <h2 className="text-4xl md:text-5xl font-bold">{t('oilLogistics.sectionTitle')}</h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FadeIn direction="up" delay={200}>
              <div className="h-full bg-white/[0.02] border border-white/10 rounded-3xl p-8 backdrop-blur-sm hover:bg-white/[0.05] transition-colors">
                 <div className="flex items-center gap-4 mb-6">
                   <Truck className="w-8 h-8 text-blue-400" />
                   <h3 className="text-2xl font-semibold">{t('oilLogistics.features.f1.title')}</h3>
                 </div>
                 <p className="text-white/60 leading-relaxed text-sm md:text-base">
                   {t('oilLogistics.features.f1.desc')}
                 </p>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={400}>
              <div className="h-full bg-white/[0.02] border border-white/10 rounded-3xl p-8 backdrop-blur-sm hover:bg-white/[0.05] transition-colors">
                 <div className="flex items-center gap-4 mb-6">
                   <ShieldCheck className="w-8 h-8 text-blue-400" />
                   <h3 className="text-2xl font-semibold">{t('oilLogistics.features.f2.title')}</h3>
                 </div>
                 <p className="text-white/60 leading-relaxed text-sm md:text-base">
                   {t('oilLogistics.features.f2.desc')}
                 </p>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={600}>
              <div className="h-full bg-white/[0.02] border border-white/10 rounded-3xl p-8 backdrop-blur-sm hover:bg-white/[0.05] transition-colors">
                 <div className="flex items-center gap-4 mb-6">
                   <Map className="w-8 h-8 text-blue-400" />
                   <h3 className="text-2xl font-semibold">{t('oilLogistics.features.f3.title')}</h3>
                 </div>
                 <p className="text-white/60 leading-relaxed text-sm md:text-base">
                   {t('oilLogistics.features.f3.desc')}
                 </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* --- SECTION 3: OTHER SERVICES (Diberikan id="services") --- */}
      <section id="services" className="md:snap-start relative w-full min-h-screen flex flex-col justify-center py-24 bg-[#06090e] border-t border-white/5">
        <div className="container mx-auto px-6 lg:px-12">
          
          <FadeIn direction="up">
            <div className="text-center mb-16 flex flex-col items-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">{t('sectors.mainTitle')}</h2>
              <div className="w-24 h-1 bg-orange-500 rounded-full" />
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Kartu 1: Oil */}
            <FadeIn direction="left" delay={200}>
              <div className="group rounded-3xl overflow-hidden bg-white/[0.02] border border-white/10 hover:bg-white/[0.05] transition-all duration-300">
                <div className="relative h-64 md:h-80 w-full overflow-hidden">
                  <img 
                    src={oilTruck} // <-- GAMBAR OTT.jpeg DIMUAT DI SINI
                    alt={t('sectors.oil.title')} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06090e] via-transparent to-transparent opacity-90" />
                  <h3 className="absolute bottom-6 left-8 text-2xl font-bold text-white z-10">
                    {t('sectors.oil.title')}
                  </h3>
                </div>
                <div className="p-8">
                  <p className="text-white/60 leading-relaxed text-lg">
                    {t('sectors.oil.desc')}
                  </p>
                </div>
              </div>
            </FadeIn>

            {/* Kartu 2: Mineral */}
            <FadeIn direction="right" delay={400}>
              <div className="group rounded-3xl overflow-hidden bg-white/[0.02] border border-white/10 hover:bg-white/[0.05] transition-all duration-300">
                <div className="relative h-64 md:h-80 w-full overflow-hidden">
                  <img 
                    src={mineralTransport} 
                    alt={t('sectors.mineral.title')} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06090e] via-transparent to-transparent opacity-90" />
                  <h3 className="absolute bottom-6 left-8 text-2xl font-bold text-white z-10">
                    {t('sectors.mineral.title')}
                  </h3>
                </div>
                <div className="p-8">
                  <p className="text-white/60 leading-relaxed text-lg">
                    {t('sectors.mineral.desc')}
                  </p>
                </div>
              </div>
            </FadeIn>

          </div>
        </div>
      </section>

      {/* --- FOOTER (SLIDE 4) --- */}
      <div className="md:snap-start w-full">
        <Footer />
      </div>

    </div>
  );
};

export default OilLogistics;