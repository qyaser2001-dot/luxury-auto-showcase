import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Car, Menu, X, Globe } from "lucide-react";
import { useLang } from "@/context/language";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { lang, setLang, t } = useLang();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#fleet", en: "Fleet", ar: "الأسطول" },
    { href: "#about", en: "About", ar: "من نحن" },
    { href: "#gallery", en: "Gallery", ar: "معرض الصور" },
    { href: "#booking", en: "Book Now", ar: "احجز الآن" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur shadow-sm py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 text-primary" data-testid="link-logo">
          <Car className="w-8 h-8" />
          <span className={`font-bold text-xl tracking-wider uppercase ${scrolled ? "text-foreground" : "text-white"}`}>
            Alfadah <span className="text-primary italic font-serif">Rental</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold uppercase tracking-widest hover:text-primary transition-colors ${
                scrolled ? "text-foreground" : "text-white/90"
              }`}
            >
              {t(link.en, link.ar)}
            </a>
          ))}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLang(lang === "en" ? "ar" : "en")}
            className={`gap-2 ${scrolled ? "text-foreground hover:bg-secondary" : "text-white hover:bg-white/20 hover:text-white"}`}
            data-testid="button-toggle-lang"
          >
            <Globe className="w-4 h-4" />
            {lang === "en" ? "العربية" : "English"}
          </Button>
        </div>

        <button
          className={`md:hidden p-2 ${scrolled ? "text-foreground" : "text-white"}`}
          onClick={() => setIsOpen(!isOpen)}
          data-testid="button-mobile-menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-border"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-bold text-foreground hover:text-primary transition-colors"
                >
                  {t(link.en, link.ar)}
                </a>
              ))}
              <Button
                variant="outline"
                className="w-full mt-4 justify-center gap-2"
                onClick={() => {
                  setLang(lang === "en" ? "ar" : "en");
                  setIsOpen(false);
                }}
              >
                <Globe className="w-4 h-4" />
                {lang === "en" ? "العربية" : "English"}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
