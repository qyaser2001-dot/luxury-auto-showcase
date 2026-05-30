import { motion } from "framer-motion";
import { Phone, Clock, Star } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useLang } from "@/context/language";

export default function TrustBar() {
  const { t } = useLang();

  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="fixed top-[72px] left-0 right-0 z-40 bg-card border-b border-border shadow-sm hidden sm:block"
    >
      <div className="container mx-auto px-4 py-2 flex items-center justify-between text-xs sm:text-sm font-medium">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-4 h-4 text-primary" />
            <span>{t("Open Now 24/7", "مفتوح الآن على مدار الساعة")}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Star className="w-4 h-4 text-primary fill-primary" />
            <span>{t("4.9/5 Rating", "تقييم 4.9/5")}</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="tel:+971503381233"
            className="flex items-center gap-2 text-foreground hover:text-primary transition-colors relative"
            data-testid="trustbar-call"
          >
            <Phone className="w-4 h-4 text-primary" />
            <span className="tracking-widest">+971 50 338 1233</span>
          </a>
          <a
            href="https://wa.me/971503381233"
            className="flex items-center gap-2 bg-green-500/10 text-green-600 px-3 py-1 rounded-full hover:bg-green-500 hover:text-white transition-all relative overflow-hidden group"
            data-testid="trustbar-whatsapp"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            <FaWhatsapp className="w-4 h-4" />
            <span>{t("WhatsApp", "واتساب")}</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}
