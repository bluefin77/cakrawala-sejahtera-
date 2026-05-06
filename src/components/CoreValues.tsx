import { ReactNode } from "react";
import { Shield, Award, Heart, Lightbulb, Leaf } from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion"; // <-- 1. Import Framer Motion

// =========================================================================
// KOMPONEN ANIMASI POP-UP
// =========================================================================
const Popup = ({ children, delay = 0, scale = 0.8, direction = 'up', className = "h-full" }: { children: ReactNode, delay?: number, scale?: number, direction?: 'up' | 'left' | 'right', className?: string }) => {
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

const CoreValues = () => {
  const { t } = useTranslation();

  const values = [
    {
      icon: Shield,
      title: t('coreValues.safety.title'),
      description: t('coreValues.safety.desc'),
    },
    {
      icon: Award,
      title: t('coreValues.reliability.title'),
      description: t('coreValues.reliability.desc'),
    },
    {
      icon: Heart,
      title: t('coreValues.satisfaction.title'),
      description: t('coreValues.satisfaction.desc'),
    },
    {
      icon: Lightbulb,
      title: t('coreValues.innovation.title'),
      description: t('coreValues.innovation.desc'),
    },
    {
      icon: Leaf,
      title: t('coreValues.environment.title'),
      description: t('coreValues.environment.desc'),
    },
  ];

  return (
    <section className="py-20 bg-background overflow-hidden">
      <div className="container px-4 mx-auto">
        
        <Popup direction="up" delay={100} className="w-full">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t('coreValues.mainTitle')}
            </h2>
            <div className="w-24 h-1 bg-secondary mx-auto" />
          </div>
        </Popup>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              // Menambahkan key di komponen terluar (Popup) dan membuat delay dinamis
              <Popup key={index} direction="up" delay={200 + (index * 150)}>
                <div
                  className="group h-full bg-card border border-border rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
                >
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed flex-grow">
                    {value.description}
                  </p>
                </div>
              </Popup>
            );
          })}
        </div>
        
      </div>
    </section>
  );
};

export default CoreValues;