import { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { CheckCircle2, Award, Users, Ship } from "lucide-react";
import { motion } from "framer-motion"; 

// --- IMPORT GAMBAR ABOUT US ---
import aboutUsImg from "@/assets/aboutUs.webp"; 

// =========================================================================
// KOMPONEN ANIMASI POP-UP (Persis seperti di Oil Logistics)
// =========================================================================
const Popup = ({ children, delay = 0, scale = 0.8, direction = 'up' }: { children: ReactNode, delay?: number, scale?: number, direction?: 'up' | 'left' | 'right' }) => {
  const directionOffset = {
    up: { y: 40, x: 0 },
    left: { x: -40, y: 0 },
    right: { x: 40, y: 0 }
  };

  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        scale: scale, 
        ...directionOffset[direction] 
      }}
      whileInView={{ 
        opacity: 1, 
        scale: 1, 
        x: 0, 
        y: 0 
      }}
      viewport={{ once: true, margin: "-10%" }} 
      transition={{ 
        duration: 0.8, 
        type: "spring", 
        stiffness: 100, 
        damping: 15, 
        delay: delay / 1000 
      }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
};

const About = () => {
  const { t } = useTranslation();

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Dekorasi Background Halus */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/3 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />

      <div className="container px-4 mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* SISI KIRI: Visual/Image Placeholder */}
          <div className="w-full lg:w-1/2">
            <Popup direction="left" delay={200}>
              <div className="relative">
                {/* Bingkai Foto Modern */}
                <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-gray-100">
                  <img 
                    src={aboutUsImg} // MENGGUNAKAN GAMBAR LOKAL DI SINI
                    alt="Corporate Office" 
                    className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                
                {/* Card Badge Mengambang */}
                <div className="absolute -bottom-6 -right-6 z-20 bg-white p-6 rounded-xl shadow-xl border border-gray-100 hidden md:block">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center text-secondary">
                      <Award size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground leading-none">Established Since</p>
                      <p className="text-xl font-bold text-foreground tracking-tight">2011</p>
                    </div>
                  </div>
                </div>

                {/* Aksen Dots dekoratif */}
                <div className="absolute -top-6 -left-6 w-24 h-24 bg-[radial-gradient(#e5e7eb_2px,transparent_2px)] [background-size:12px_12px] -z-0" />
              </div>
            </Popup>
          </div>

          {/* SISI KANAN: Konten Teks */}
          <div className="w-full lg:w-1/2 text-left">
            
            <Popup direction="up" delay={100}>
              <div className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-secondary uppercase bg-secondary/10 rounded-full">
                {t('navbar.about')}
              </div>
            </Popup>
            
            <Popup direction="up" delay={200}>
              <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-8 leading-[1.15]">
                {t('about.title')} 
                <span className="text-secondary">.</span>
              </h2>
            </Popup>

            <Popup direction="up" delay={400}>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p className="border-l-4 border-secondary pl-6 italic font-medium text-foreground/80">
                  {t('about.p1')}
                </p>
                <p>{t('about.p2')}</p>
                <p>{t('about.p3')}</p>
              </div>
            </Popup>

            {/* List Keunggulan Cepat (Dianimasikan satu per satu dengan delay bertambah) */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { icon: <Users size={18} />, text: "Professional Crew" },
                { icon: <CheckCircle2 size={18} />, text: "Modern Fleet" },
                { icon: <Award size={18} />, text: "Eco Responsibility" },
              ].map((item, idx) => (
                <Popup key={idx} direction="up" delay={600 + (idx * 150)}>
                  <div className="flex items-center gap-3 group">
                    <div className="text-secondary group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                    <span className="text-sm font-bold text-foreground/70 uppercase tracking-wide">
                      {item.text}
                    </span>
                  </div>
                </Popup>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;