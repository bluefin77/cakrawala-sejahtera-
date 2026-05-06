import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import hero from "@/assets/HeroBanner.webp";
// Tambahkan ikon "Settings" (atau Monitor/Wrench) untuk IT Maintenance
import { ArrowRight, Menu, X, Droplets, Sun, Settings } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom"; 

const Hero = () => {
  const { t } = useTranslation();
  const navigate = useNavigate(); 
  
  // State untuk Burger Menu Divisi
  const [isSectorOpen, setIsSectorOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // --- PERBAIKAN LOGIKA SCROLL ---
  const scrollToSection = (sectionId: string) => {
    const container = document.getElementById("main-scroll"); // Container scroll utama
    const element = document.getElementById(sectionId); // Elemen target (services atau contact)
    
    if (element) {
      const offset = 80; // Jarak aman dari navbar
      const elementPosition = element.getBoundingClientRect().top;
      
      if (container) {
        // Jika menggunakan custom container (seperti id="main-scroll")
        container.scrollTo({ 
          top: container.scrollTop + elementPosition - offset, 
          behavior: "smooth" 
        });
      } else {
        // Fallback ke window scroll bawaan browser
        window.scrollTo({ 
          top: window.pageYOffset + elementPosition - offset, 
          behavior: "smooth" 
        });
      }
    }
    
    // Pastikan menu tertutup
    setIsSectorOpen(false); 
  };

  // Menutup dropdown jika user klik di luar menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsSectorOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      
      {/* --- BURGER BAR DIVISI (Melayang di Pojok Kanan Atas Hero) --- */}
      <div className="absolute top-24 right-4 md:right-8 z-40" ref={dropdownRef}>
        <button 
          onClick={() => setIsSectorOpen(!isSectorOpen)}
          className="p-2 text-primary-foreground hover:text-secondary transition-colors drop-shadow-md focus:outline-none"
          title="Divisions Menu"
        >
          {isSectorOpen ? <X size={32} /> : <Menu size={32} />}
        </button>

        {/* Dropdown Menu Divisi */}
        {isSectorOpen && (
          <div className="absolute right-0 mt-2 w-56 bg-white border border-border rounded-xl shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95 duration-200">
            
            {/* 1. Tombol Solar Energy (Paling Atas) */}
            <button 
              onClick={() => {
                navigate('/solar-energy'); 
                setIsSectorOpen(false);    
              }}
              className="flex items-center gap-3 w-full text-left px-4 py-3 text-sm hover:bg-orange-50 text-orange-600 font-bold transition-colors"
            >
              <Sun className="w-5 h-5 text-orange-500" /> {t('divisions.solar', 'Solar Energy')}
            </button>

            {/* 2. Tombol Oil Logistics (Tengah) */}
            <button 
              onClick={() => {
                navigate('/oil-logistics'); 
                setIsSectorOpen(false);    
              }}
              className="flex items-center gap-3 w-full text-left px-4 py-3 text-sm hover:bg-blue-50 text-blue-800 font-bold transition-colors border-t border-gray-50"
            >
              <Droplets className="w-5 h-5 text-blue-600" /> {t('divisions.oil', 'Oil Logistics')}
            </button>

            {/* 3. Tombol IT Maintenance (Bawah) */}
            <button 
              onClick={() => {
                navigate('/it-maintenance'); // Pastikan route di App.tsx sesuai
                setIsSectorOpen(false);    
              }}
              className="flex items-center gap-3 w-full text-left px-4 py-3 text-sm hover:bg-gray-100 text-gray-800 font-bold transition-colors border-t border-gray-50"
            >
              <Settings className="w-5 h-5 text-gray-600" /> {t('divisions.it', 'Technology Services')}
            </button>

          </div>
        )}
      </div>
      {/* --- AKHIR BURGER BAR --- */}

      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={hero} 
          alt="PT Cakrawala Sejahtera Fleet" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 mx-auto text-center mt-12 md:mt-0">
        <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 animate-fade-in">
          CAKRAWALA SEJAHTERA
        </h1>
        
        <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
          {t('hero.subtitle', 'Pushing high-level productivity by saving time & energy')} 
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            variant="secondary"
            className="group"
            onClick={() => scrollToSection("services")} // <-- Memanggil fungsi baru
          >
            {t('hero.servicesBtn', 'Our Services')}
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="border-2 border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            onClick={() => scrollToSection("contact")} // <-- Memanggil fungsi baru
          >
            {t('hero.contactBtn', 'Contact Us')}
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hidden md:block absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex justify-center p-2">
          <div className="w-1 h-3 bg-primary-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;