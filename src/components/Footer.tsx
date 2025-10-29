import logo from "@/assets/logo.png";
import { Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground py-12">
      <div className="container px-4 mx-auto">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Logo and Company Name */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="PT Cakrawala Sejahtera" className="h-12 w-auto" />
            </div>
            <h3 className="text-xl font-bold mb-2">PT. CAKRAWALA SEJAHTERA</h3>
            <p className="text-primary-foreground/80 text-sm">
              Pushing high-level productivity by saving time & energy.
            </p>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <a 
                  href="mailto:admin@cakrawalasejahtera.com"
                  className="hover:text-secondary transition-colors"
                >
                  admin@cakrawalasejahtera.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <p className="text-sm">
                  Jl. Kemang Utara No.26B<br />
                  Kota Jakarta Selatan, 12730
                </p>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm">
              <li>Time Charter</li>
              <li>Freight Charter</li>
              <li>Land Transport</li>
              <li>Technology Services</li>
              <li>IT Maintenance</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} PT. Cakrawala Sejahtera. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
