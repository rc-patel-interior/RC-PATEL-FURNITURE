import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export default function FloatingContacts() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <motion.a
        href="tel:+918976637493"
        initial={{ opacity: 0, scale: 0, x: 20 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.4, delay: 1.2 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl transition-shadow"
        data-testid="button-floating-call"
        aria-label="Call us"
        title="Call +91 89766 37493"
      >
        <Phone className="w-6 h-6" />
      </motion.a>

      <motion.a
        href="https://wa.me/918976637493?text=Hi%2C%20I%27m%20interested%20in%20custom%20furniture.%20Can%20you%20share%20more%20details%3F"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0, x: 20 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.4, delay: 1.4 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl transition-shadow"
        data-testid="button-floating-whatsapp"
        aria-label="Chat on WhatsApp"
        title="WhatsApp us"
      >
        <SiWhatsapp className="w-7 h-7" />
      </motion.a>
    </div>
  );
}
