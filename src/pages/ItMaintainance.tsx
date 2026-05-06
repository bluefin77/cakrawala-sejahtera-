import { useState, useEffect, useRef, ReactNode } from "react";
import { MonitorSmartphone, Server, ShieldCheck, Wrench } from "lucide-react";
import { useTranslation } from "react-i18next";
import Navbar from "@/components/Navbar"; 
import Footer from "@/components/Footer"; 

// --- KOMPONEN ANIMASI SCROLL ---
// Komponen pembantu untuk membuat efek fade-in dari bawah saat di-scroll
const FadeInScroll = ({ children, delay = 0 }: { children: ReactNode, delay?: number }) => {
  const [isVisible, setVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      });
    }, { threshold: 0.1 }); // Muncul saat 10% elemen terlihat

    if (domRef.current) observer.observe(domRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={domRef}
      className={`transition-all duration-1000 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const ItMaintainance = () => {
  const { t } = useTranslation();

  // Data sekarang mengambil string dari i18n
  const services = [
    {
      icon: <MonitorSmartphone className="w-10 h-10 text-slate-700 transition-transform group-hover:scale-110 duration-300" />,
      title: t('itMaintenance.services.hw.title'),
      description: t('itMaintenance.services.hw.desc')
    },
    {
      icon: <Server className="w-10 h-10 text-slate-700 transition-transform group-hover:scale-110 duration-300" />,
      title: t('itMaintenance.services.nw.title'),
      description: t('itMaintenance.services.nw.desc')
    },
    {
      icon: <ShieldCheck className="w-10 h-10 text-slate-700 transition-transform group-hover:scale-110 duration-300" />,
      title: t('itMaintenance.services.cyber.title'),
      description: t('itMaintenance.services.cyber.desc')
    },
    {
      icon: <Wrench className="w-10 h-10 text-slate-700 transition-transform group-hover:scale-110 duration-300" />,
      title: t('itMaintenance.services.prev.title'),
      description: t('itMaintenance.services.prev.desc')
    }
  ];

  return (
    // Wrapper luar dibuat setinggi layar (h-screen) agar snapping bisa bekerja di dalam main-scroll
    <div className="h-screen bg-gray-50 flex flex-col overflow-hidden">
      <Navbar />

      {/* CONTAINER SCROLL UTAMA */}
      {/* md:snap-y md:snap-mandatory -> Mengaktifkan scroll snapping HANYA di desktop */}
      <main 
        id="main-scroll" 
        className="flex-grow overflow-y-auto overflow-x-hidden md:snap-y md:snap-mandatory scroll-smooth"
      >
        
        {/* HERO SECTION */}
        <section 
          id="hero" 
          // md:snap-start -> Titik henti snap. min-h-screen memastikan section memenuhi layar
          className="md:snap-start min-h-screen flex flex-col justify-center bg-slate-900 px-4 text-center relative pt-20"
        >
          <div className="container mx-auto max-w-4xl relative z-10">
            <FadeInScroll delay={100}>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                {t('itMaintenance.heroTitle')}
              </h1>
            </FadeInScroll>
            
            <FadeInScroll delay={300}>
              <p className="text-lg md:text-2xl text-slate-300 leading-relaxed max-w-3xl mx-auto">
                {t('itMaintenance.heroDesc')}
              </p>
            </FadeInScroll>
          </div>
          
          {/* Aksen visual background sederhana */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-950/50 pointer-events-none" />
        </section>

        {/* SERVICES GRID SECTION */}
        <section 
          id="services" 
          className="md:snap-start min-h-screen flex flex-col justify-center py-24 px-4 bg-gray-50"
        >
          <div className="container mx-auto max-w-6xl">
            <FadeInScroll delay={100}>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                  {t('itMaintenance.sectionTitle')}
                </h2>
                <div className="w-24 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
              </div>
            </FadeInScroll>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <FadeInScroll key={index} delay={200 + (index * 150)}>
                  <div className="group bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                    <div className="bg-slate-50 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-50 transition-colors duration-300">
                      {service.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-slate-800 mb-4 group-hover:text-blue-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed text-lg">
                      {service.description}
                    </p>
                  </div>
                </FadeInScroll>
              ))}
            </div>
          </div>
        </section>

        {/* FOOTER SECTION */}
        {/* Footer juga di-snap agar saat discroll paling bawah, footer langsung terkunci rapi */}
        <div className="md:snap-start bg-slate-900 flex flex-col justify-end">
          <Footer />
        </div>

      </main>
    </div>
  );
};

export default ItMaintainance;