import { Phone, MapPin, Instagram } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border pt-20 pb-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground tracking-wider uppercase">Alfadah <span className="text-primary">Rental</span></h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Premium automotive rentals delivering excellence, speed, and cinematic luxury across Fujairah, Khor Fakkan, Sharjah, and Kalba.
            </p>
            <div className="flex gap-4">
              <a href="https://wa.me/971503381233" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-white transition-colors" data-testid="link-social-whatsapp">
                <FaWhatsapp className="w-5 h-5" />
              </a>
              <a href="https://instagram.com" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-white transition-colors" data-testid="link-social-instagram">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-foreground font-bold uppercase tracking-widest text-sm mb-6">Explore</h4>
            <ul className="space-y-4">
              {['Fleet', 'About Us', 'Service Areas', 'FAQ'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(/ /g, '-')}`} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-foreground font-bold uppercase tracking-widest text-sm mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex items-start gap-3 hover:text-foreground transition-colors">
                <Phone className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <a href="tel:+971503381233">+971 50 338 1233</a>
              </li>
              <li className="flex items-start gap-3 hover:text-foreground transition-colors">
                <FaWhatsapp className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <a href="https://wa.me/971503381233">WhatsApp Us</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-foreground font-bold uppercase tracking-widest text-sm mb-6">Headquarters</h4>
            <div className="flex items-start gap-3 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <p>Khor Fakkan cinema road<br />Al bardy<br />Fujairah, UAE</p>
            </div>
          </div>

        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Alfadah Rental Car. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
