import { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { TrendingUp, Leaf, ShieldCheck, Zap } from "lucide-react";
import { motion } from "framer-motion";

// =========================================================================
// KOMPONEN ANIMASI POP-UP
// =========================================================================
const Popup = ({ children, delay = 0, scale = 0.8, direction = 'up', className = "h-full w-full" }: { children: ReactNode, delay?: number, scale?: number, direction?: 'up' | 'left' | 'right', className?: string }) => {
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

const WhyChooseUs = () => {
  const { t } = useTranslation();

  // Memasukkan data translasi ke dalam array kartu
  const reasons = [
    {
      icon: <TrendingUp className="w-8 h-8 text-orange-500" />,
      title: t('whyUsHome.cards.expertise.title'),
      description: t('whyUsHome.cards.expertise.desc')
    },
    {
      icon: <Leaf className="w-8 h-8 text-green-500" />,
      title: t('whyUsHome.cards.sustainability.title'),
      description: t('whyUsHome.cards.sustainability.desc')
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-blue-500" />,
      title: t('whyUsHome.cards.safety.title'),
      description: t('whyUsHome.cards.safety.desc')
    },
    {
      icon: <Zap className="w-8 h-8 text-yellow-500" />,
      title: t('whyUsHome.cards.efficiency.title'),
      description: t('whyUsHome.cards.efficiency.desc')
    }
  ];

  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          
          <Popup direction="up" delay={100} className="w-full">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              {t('whyUsHome.title1')}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500">
                {t('whyUsHome.titleHighlight')}
              </span>
              {t('whyUsHome.title2')}
            </h2>
          </Popup>
          
          <Popup direction="up" delay={200} className="w-full flex justify-center">
            <div className="w-24 h-1 bg-orange-500 mb-6" />
          </Popup>
          
          <Popup direction="up" delay={300} className="w-full">
            <p className="text-lg text-gray-600">
              {t('whyUsHome.desc')}
            </p>
          </Popup>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {reasons.map((reason, index) => (
            <Popup key={index} direction="up" delay={400 + (index * 150)}>
              <div 
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col"
              >
                <div className="w-16 h-16 bg-gray-50 rounded-xl flex items-center justify-center mb-6">
                  {reason.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{reason.title}</h3>
                <p className="text-gray-600 leading-relaxed flex-grow">
                  {reason.description}
                </p>
              </div>
            </Popup>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;