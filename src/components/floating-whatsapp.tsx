import { FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";

export default function FloatingWhatsApp() {
  return (
    <motion.a
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2, type: "spring", stiffness: 200, damping: 20 }}
      href="https://wa.me/971503381233"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 sm:bottom-8 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-2xl hover:scale-110 hover:bg-green-600 transition-all duration-300"
      aria-label="Contact us on WhatsApp"
      data-testid="link-floating-whatsapp"
    >
      <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20" />
      <FaWhatsapp className="w-7 h-7 relative z-10" />
    </motion.a>
  );
}
