import { ReactNode } from "react";
import { Eye, Target } from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion"; // <-- 1. Import Framer Motion

// =========================================================================
// KOMPONEN ANIMASI POP-UP
// =========================================================================
const Popup = ({ children, delay = 0, scale = 0.8, direction = 'up', className = "w-full flex justify-center" }: { children: ReactNode, delay?: number, scale?: number, direction?: 'up' | 'left' | 'right', className?: string }) => {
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
      className={className}
    >
      {children}
    </motion.div>
  );
};

const VisionMission = () => {
  const { t } = useTranslation();

  return (
    // Menggunakan min-h-screen dan flex agar warna biru-abu memenuhi seluruh layar
    <section className="w-full min-h-screen flex flex-col justify-center items-center bg-[#e6ecf1] py-24 overflow-hidden">
      <div className="container px-4 mx-auto">
        
        {/* Container Flex untuk membagi kolom */}
        <div className="flex flex-col md:flex-row justify-center items-center md:items-stretch max-w-5xl mx-auto relative gap-12 md:gap-0">
          
          {/* --- KOLOM 1: VISION --- */}
          <div className="flex-1 flex flex-col items-center text-center px-6 md:px-12 w-full">
            {/* Lingkaran Ikon */}
            <Popup direction="up" delay={100}>
              <div className="w-32 h-32 bg-white rounded-full shadow-[0_15px_35px_rgba(0,0,0,0.06)] flex items-center justify-center mb-8 border-[6px] border-[#f4f7f9] relative">
                <Eye className="w-14 h-14 text-[#5c8ab9]" strokeWidth={1.5} />
              </div>
            </Popup>
            
            {/* Judul */}
            <Popup direction="up" delay={200}>
              <h2 className="text-2xl md:text-3xl font-light text-[#1c2b44] uppercase tracking-[0.2em] mb-5">
                {t('visionMission.visionTitle')}
              </h2>
            </Popup>
            
            {/* Deskripsi */}
            <Popup direction="up" delay={300}>
              <p className="text-sm md:text-base text-gray-500 leading-relaxed max-w-sm">
                {t('visionMission.visionDesc')}
              </p>
            </Popup>
          </div>

          {/* --- GARIS PEMBATAS (DIVIDER) --- */}
          <motion.div 
            initial={{ opacity: 0, scaleY: 0 }}
            whileInView={{ opacity: 1, scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
            className="flex items-center justify-center"
          >
            {/* Garis vertikal putih untuk Desktop */}
            <div className="hidden md:block w-[2px] h-full bg-white my-4" />
            {/* Garis horizontal putih untuk Mobile */}
            <div className="md:hidden h-[2px] w-3/4 bg-white my-4" />
          </motion.div>

          {/* --- KOLOM 2: MISSION --- */}
          <div className="flex-1 flex flex-col items-center text-center px-6 md:px-12 w-full">
            {/* Lingkaran Ikon */}
            <Popup direction="up" delay={400}>
              <div className="w-32 h-32 bg-white rounded-full shadow-[0_15px_35px_rgba(0,0,0,0.06)] flex items-center justify-center mb-8 border-[6px] border-[#f4f7f9] relative">
                <Target className="w-14 h-14 text-[#5c8ab9]" strokeWidth={1.5} />
              </div>
            </Popup>
            
            {/* Judul */}
            <Popup direction="up" delay={500}>
              <h2 className="text-2xl md:text-3xl font-light text-[#1c2b44] uppercase tracking-[0.2em] mb-5">
                {t('visionMission.missionTitle')}
              </h2>
            </Popup>
            
            {/* Deskripsi */}
            <Popup direction="up" delay={600}>
              <p className="text-sm md:text-base text-gray-500 leading-relaxed max-w-sm">
                {t('visionMission.missionDesc')}
              </p>
            </Popup>
          </div>

        </div>
      </div>
    </section>
  );
};

export default VisionMission;