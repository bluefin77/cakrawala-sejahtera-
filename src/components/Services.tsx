import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import solarInstallationImage from "../assets/SolarPanel.webp";
import landTransportImage from "../assets/LandTransport.webp"; 
import maintenanceImage from "../assets/SM.webp"; 

const Services = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const sliderRef = useRef<HTMLDivElement>(null);

  const slide = (direction: 'left' | 'right') => {
    if (sliderRef.current && sliderRef.current.children.length > 0) {
      // Hitung persis 1 lebar kartu ditambah gap-6 (24px)
      const cardWidth = sliderRef.current.children[0].clientWidth;
      const scrollAmount = cardWidth + 24; 
      
      sliderRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const servicesData = [
    {
      image: solarInstallationImage, 
      title: t('services.solar.installation.title'),
      description: t('services.solar.installation.desc'),
      link: '/solar-energy'
    },
    {
      image: landTransportImage, 
      title: t('services.oil.land.title'),
      description: t('services.oil.land.desc'),
      link: '/oil-logistics'
    },
    {
      image: maintenanceImage, 
      title: t('services.solar.maintenance.title'),
      description: t('services.solar.maintenance.desc'),
      link: '/it-maintenance'
    },
  ];

  return (
    <div className="w-full py-24 bg-white overflow-hidden">
      <div className="container px-4 mx-auto mb-12">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('services.mainTitle')}
          </h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto" />
        </div>
      </div>

      <div className="relative max-w-[95rem] mx-auto px-4 md:px-8">
        
        {/* Tombol Kiri */}
        <button 
          onClick={() => slide('left')}
          className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 z-20 bg-white/90 md:hover:bg-white active:bg-gray-200 text-gray-800 p-3 rounded-md shadow-lg transition-all hidden md:block"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <div 
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto scroll-smooth pb-10 pt-4 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {servicesData.map((service, index) => (
            <div 
              key={index}
              className="relative shrink-0 w-[85vw] md:w-[70vw] lg:w-[50vw] max-w-[900px] h-[450px] md:h-[500px] lg:h-[550px] rounded-2xl overflow-hidden shadow-2xl group cursor-grab active:cursor-grabbing snap-center"
            >
              <img 
                src={service.image} 
                alt={service.title} 
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover md:group-hover:scale-105 transition-transform duration-700"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />

              <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 pr-16 md:pr-24">
                <h3 className="text-3xl md:text-5xl font-bold text-white mb-3 drop-shadow-md">
                  {service.title}
                </h3>
                <p className="text-base md:text-lg text-white/90 mb-8 max-w-2xl drop-shadow-md">
                  {service.description}
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  {/* TOMBOL CONTACT US (Direct WA) */}
                  <a 
                    href={`https://wa.me/6281181221929?text=Halo%20PT.%20Cakrawala%20Sejahtera,%20saya%20ingin%20berkonsultasi%20mengenai%20layanan%20${encodeURIComponent(service.title)}`}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-[#3b82f6] md:hover:bg-blue-600 active:bg-blue-800 text-white font-semibold py-3 px-8 rounded-md transition-colors w-full sm:w-auto text-center inline-block"
                  >
                    Contact Us
                  </a>
                  
                  <button 
                    onClick={() => navigate(service.link)} 
                    className="bg-white md:hover:bg-gray-100 active:bg-gray-300 text-gray-900 font-semibold py-3 px-8 rounded-md transition-colors w-full sm:w-auto text-center"
                  >
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tombol Kanan */}
        <button 
          onClick={() => slide('right')}
          className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 z-20 bg-white/90 md:hover:bg-white active:bg-gray-200 text-gray-800 p-3 rounded-md shadow-lg transition-all hidden md:block"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

      </div>
    </div>
  );
};

export default Services;