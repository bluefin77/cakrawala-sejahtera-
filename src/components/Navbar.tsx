import { useState, useEffect, useRef } from "react";
import { Globe, ChevronDown, Menu, X, Download } from "lucide-react"; 
import logo from "@/assets/favicon.ico";
import { useTranslation } from "react-i18next";
import { useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const [activeSection, setActiveSection] = useState("hero");
  
  const [isLangOpen, setIsLangOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);
  const downloadDropdownRef = useRef<HTMLDivElement>(null);

  // Mengecek apakah user sedang berada di Homepage ("/")
  const isHomePage = location.pathname === "/";
  // Mengecek apakah user sedang berada di halaman IT Maintenance
  const isItMaintenancePage = location.pathname === "/it-maintenance";

  useEffect(() => {
    const handleScroll = () => {
      const scrollContainer = document.getElementById("main-scroll");
      if (scrollContainer) {
        setIsScrolled(scrollContainer.scrollTop > 20);
      } else {
        setIsScrolled(window.scrollY > 20);
      }
    };
    
    handleScroll(); 
    
    const scrollContainer = document.getElementById("main-scroll");
    if (scrollContainer) {
      scrollContainer.addEventListener("scroll", handleScroll);
      return () => scrollContainer.removeEventListener("scroll", handleScroll);
    } else {
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
      if (downloadDropdownRef.current && !downloadDropdownRef.current.contains(event.target as Node)) {
        setIsDownloadOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // --- handleLogoClick ---
  const handleLogoClick = () => {
    setActiveSection("hero"); 
    const container = document.getElementById("main-scroll");
    // Jika BUKAN di Homepage, klik logo PT Cakrawala akan memulangkan ke Homepage utama
    if (!isHomePage) {
      navigate("/");
      setTimeout(() => {
        if (container) container.scrollTo({ top: 0, behavior: "smooth" });
        else window.scrollTo({ top: 0, behavior: "smooth" });
      }, 100);
    } else {
      if (container) container.scrollTo({ top: 0, behavior: "smooth" });
      else window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  // --- LOGIKA NAVIGASI YANG CERDAS ---
  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId); 
    setIsMobileMenuOpen(false);
    setIsLangOpen(false);
    setIsDownloadOpen(false); 

    const executeScroll = () => {
      const container = document.getElementById("main-scroll");
      const element = document.getElementById(sectionId);
      
      if (element) {
        const offset = 80; // Offset untuk kompensasi tinggi navbar
        const elementPosition = element.getBoundingClientRect().top;
        if (container) {
          container.scrollTo({ top: container.scrollTop + elementPosition - offset, behavior: "smooth" });
        } else {
          window.scrollTo({ top: window.pageYOffset + elementPosition - offset, behavior: "smooth" });
        }
      } else if (sectionId === "hero") {
        if (container) container.scrollTo({ top: 0, behavior: "smooth" });
        else window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (sectionId === "footer") {
         if (container) container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
         else window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
      }
    };

    // CEK: Apakah elemen yang dituju ADA di halaman saat ini?
    const elementExists = document.getElementById(sectionId);

    // Jika elemennya ada, ATAU targetnya Home ("hero") / Footer, lakukan scroll di halaman yang sama!
    if (elementExists || sectionId === "hero" || sectionId === "footer") {
      executeScroll();
    } else {
      // JIKA elemen TIDAK ADA (misal cari 'about' saat di halaman IT), baru paksa redirect ke Homepage
      navigate("/");
      setTimeout(executeScroll, 300); 
    }
  };

  // --- LOGIKA MENU KHUSUS IT MAINTENANCE ---
  const baseNavLinks = [
    { label: t('navbar.home'), id: "hero" },
    { label: t('navbar.about'), id: "about" },
    { label: t('navbar.services'), id: "services" },
    { label: t('navbar.contact'), id: "footer" }, 
  ];

  // Jika sedang di halaman IT Maintenance, sembunyikan menu "About"
  const navLinks = isItMaintenancePage
    ? baseNavLinks.filter(link => link.id !== "about")
    : baseNavLinks;

  const isDarkText = false; // Teks selalu putih di Navy/Transparan
  
  // --- PERBAIKAN WARNA BACKGROUND ---
  // Pastikan Navy dipaksa di halaman IT Maintenance, terlepas dari scroll
  const shouldForceNavy = isScrolled || isMobileMenuOpen || isItMaintenancePage;

  const navBackground = shouldForceNavy
    ? "bg-[#0f172a] shadow-lg border-b border-white/10" 
    : "bg-transparent";

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBackground}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          
          <button onClick={handleLogoClick} className="flex items-center gap-3 group">
            <img src={logo} alt="Logo" className="h-12 w-auto transition-transform group-hover:scale-105" />
            <div className="hidden md:block text-left">
              <h1 className={`text-lg font-bold leading-tight transition-colors ${isDarkText ? "text-foreground" : "text-white"}`}>
                 CAKRAWALA SEJAHTERA
              </h1>
            </div>
          </button>

          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-6 mr-4">
              {navLinks.map((link) => (
                <button 
                  key={link.id} 
                  onClick={() => scrollToSection(link.id)}
                  className={`font-bold transition-colors hover:text-orange-400 ${
                    // Highlight aktif hanya berfungsi jika di Homepage
                    activeSection === link.id && isHomePage
                      ? "text-orange-500" 
                      : isDarkText ? "text-foreground" : "text-white" 
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="relative" ref={downloadDropdownRef}>
              <button onClick={() => {
                  setIsDownloadOpen(!isDownloadOpen);
                  setIsLangOpen(false); 
                }}
                className={`flex items-center gap-1.5 text-sm font-bold transition-colors hover:text-orange-400 ${isDarkText ? "text-foreground" : "text-white"}`}>
                <Download className="w-4 h-4" />
                <span>Download</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isDownloadOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isDownloadOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-border rounded-md shadow-xl py-1 z-50">
                  <a href="/Company_Profile_Cakrawala.pdf" download className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 text-gray-800">
                    Company Profile
                  </a>
                </div>
              )}
            </div>

            <div className="relative" ref={langDropdownRef}>
              <button onClick={() => {
                  setIsLangOpen(!isLangOpen);
                  setIsDownloadOpen(false); 
                }}
                className={`flex items-center gap-1.5 text-sm font-bold uppercase transition-colors hover:text-orange-400 ${isDarkText ? "text-foreground" : "text-white"}`}>
                <Globe className="w-4 h-4" />
                <span>{i18n.language}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isLangOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isLangOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-white border border-border rounded-md shadow-xl py-1 z-50">
                  <button onClick={() => { i18n.changeLanguage("EN"); setIsLangOpen(false); }} className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 text-gray-800">EN - English</button>
                  <button onClick={() => { i18n.changeLanguage("ID"); setIsLangOpen(false); }} className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 text-gray-800">ID - Indonesia</button>
                </div>
              )}
            </div>
          </div>

          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 ${isDarkText ? "text-foreground" : "text-white"}`}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div 
        className={`md:hidden absolute top-20 left-0 w-full bg-[#0f172a] shadow-xl border-t border-white/10 transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col px-4 py-6 space-y-4">
          
          {navLinks.map((link) => (
            <button 
              key={link.id} 
              onClick={() => scrollToSection(link.id)}
              className={`text-left font-medium transition-colors py-2 border-b border-white/5 ${
                // Highlight aktif hanya berfungsi jika di Homepage
                activeSection === link.id && isHomePage
                  ? "text-orange-500" 
                  : "text-white hover:text-orange-400"
              }`}
            >
              {link.label}
            </button>
          ))}

          <a 
            href="/Company_Profile_Cakrawala.pdf" 
            download
            className="flex items-center gap-2 text-left font-medium text-white hover:text-orange-400 transition-colors py-2 border-b border-white/5"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <Download className="w-4 h-4" /> Download Company Profile
          </a>

          <div className="pt-2">
            <p className="text-sm text-gray-400 mb-2 flex items-center gap-2">
              <Globe className="w-4 h-4" /> Language / Bahasa
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => { i18n.changeLanguage("EN"); setIsMobileMenuOpen(false); }}
                className={`px-3 py-1 rounded text-sm ${i18n.language === 'EN' ? 'bg-orange-500 text-white' : 'bg-gray-800 text-gray-300'}`}
              >
                EN
              </button>
              <button 
                onClick={() => { i18n.changeLanguage("ID"); setIsMobileMenuOpen(false); }}
                className={`px-3 py-1 rounded text-sm ${i18n.language === 'ID' ? 'bg-orange-500 text-white' : 'bg-gray-800 text-gray-300'}`}
              >
                ID
              </button>
            </div>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;