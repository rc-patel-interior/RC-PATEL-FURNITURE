import { Phone, Mail, MapPin } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <span className="font-serif text-2xl font-bold tracking-wider">
              R.C. PATEL
              <span className="block text-[10px] tracking-[0.3em] font-sans font-normal uppercase mt-1 text-background/60">
                Furniture & Interior
              </span>
            </span>
            <p className="mt-6 text-sm text-background/50 font-light leading-relaxed max-w-xs">
              Handcrafted furniture for discerning homes and offices. Over a decade of craftsmanship excellence in Mumbai.
            </p>
          </div>
          
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 text-background/80">Quick Links</h4>
            <nav className="space-y-3">
              {["Home", "About", "Collections", "Process", "Gallery", "Contact"].map((link) => (
                <a 
                  key={link}
                  href={`#${link.toLowerCase() === "home" ? "hero" : link.toLowerCase() === "collections" ? "services" : link.toLowerCase()}`}
                  className="block text-sm text-background/50 hover:text-primary transition-colors"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>
          
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 text-background/80">Contact Info</h4>
            <div className="space-y-4">
              <a href="tel:+918976637493" className="flex items-center gap-3 text-sm text-background/50 hover:text-primary transition-colors">
                <Phone className="w-4 h-4" />
                +91 89766 37493
              </a>
              <a href="mailto:crpmumbai15@gmail.com" className="flex items-center gap-3 text-sm text-background/50 hover:text-primary transition-colors">
                <Mail className="w-4 h-4" />
                crpmumbai15@gmail.com
              </a>
              <div className="flex items-center gap-3 text-sm text-background/50">
                <MapPin className="w-4 h-4" />
                Mumbai, Maharashtra, India
              </div>
              <a 
                href="https://wa.me/918976637493"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#25D366] hover:text-[#20bd5a] transition-colors"
              >
                <SiWhatsapp className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-background/40">
            {currentYear} R.C. Patel Furniture. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a 
              href="https://rcpatel.online" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xs text-background/40 hover:text-primary transition-colors"
            >
              Interior Design Services
            </a>
            <span className="w-1 h-1 bg-background/20 rounded-full" />
            <a 
              href="https://rcpatel.online/#contact" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xs text-background/40 hover:text-primary transition-colors"
            >
              Full Portfolio
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
