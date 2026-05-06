import logo from "@/assets/favicon.ico"; // Ganti dengan logo asli Anda
import { Mail } from "lucide-react"; // Ikon MapPin sudah dihapus
import { FaWhatsapp } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer id="contact" className="bg-primary text-primary-foreground py-12">
      <div className="container px-4 mx-auto relative">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Logo and Company Name */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="PT Cakrawala Sejahtera" className="h-12 w-auto" />
            </div>
            <h3 className="text-xl font-bold mb-2">PT. CAKRAWALA SEJAHTERA</h3>
            <p className="text-primary-foreground/80 text-sm">
              {t('footer.desc')}
            </p>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.contactTitle')}</h4>
            <div className="space-y-3">
              {/* --- LINK EMAIL --- */}
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <a 
                  href="mailto:info@cakrawalasejahtera.com"
                  className="hover:text-secondary transition-colors"
                >
                  info@cakrawalasejahtera.com
                </a>
              </div>
              
              {/* --- TAMBAHAN LINK WHATSAPP DI BAWAH EMAIL --- */}
              <div className="flex items-start gap-3">
                <FaWhatsapp className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <a 
                  href="https://wa.me/6281181221929?text=Halo%20PT.%20Cakrawala%20Sejahtera,%20saya%20ingin%20berkonsultasi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-secondary transition-colors"
                >
                  +62 811-8122-1929
                </a>
              </div>
              {/* --------------------------------------------- */}

            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.servicesTitle')}</h4>
            <ul className="space-y-2 text-sm">
              <li>{t('footer.servicesList.freight')}</li>
              <li>{t('footer.servicesList.land')}</li>
              <li>{t('footer.servicesList.tech')}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} PT. Cakrawala Sejahtera. {t('footer.rights')}</p>
        </div>
      </div>

      {/* --- TOMBOL WHATSAPP (Floating Icon Bawah) --- */}
      <a
        href="https://wa.me/6281181221929?text=Halo%20PT.%20Cakrawala%20Sejahtera,%20saya%20ingin%20berkonsultasi"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 group flex items-center justify-center text-white rounded-full bg-[#25D366] hover:bg-[#128C7E] shadow-lg transition-all duration-300 ease-in-out overflow-hidden h-16 w-16 hover:w-auto p-4 hover:p-4 hover:px-6"
        title="Hubungi kami melalui WhatsApp"
      >
        <FaWhatsapp className="w-8 h-8 flex-shrink-0" />
        <span className="text-base font-semibold max-w-0 opacity-0 group-hover:max-w-xs group-hover:opacity-100 group-hover:ml-3 transition-all duration-300 ease-in-out whitespace-nowrap">
          {t('footer.wa')}
        </span>
      </a>
      {/* --- AKHIR TOMBOL WHATSAPP --- */}
      
    </footer>
  );
};

export default Footer;