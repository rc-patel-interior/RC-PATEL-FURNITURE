import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

const areas = [
  "Andheri", "Bandra", "Borivali", "Kandivali", "Malad", "Goregaon",
  "Powai", "Juhu", "Worli", "Lower Parel", "Dadar", "Thane",
  "Navi Mumbai", "Vashi", "Kharghar", "Ghatkopar", "Mulund", "Chembur"
];

export default function ContactSection() {
  const whatsappLink = "https://wa.me/918976637493?text=Hi%2C%20I%27m%20interested%20in%20custom%20furniture.%20Can%20you%20share%20more%20details%3F";

  return (
    <section id="contact" className="py-24 md:py-32 bg-secondary text-secondary-foreground relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <span className="text-primary font-bold uppercase tracking-[0.2em] text-xs">Get in Touch</span>
          <h2 className="text-4xl md:text-5xl font-serif mt-4 leading-tight">
            Let's Build Something <span className="italic text-primary">Beautiful</span>
          </h2>
          <p className="mt-6 text-secondary-foreground/70 font-light leading-relaxed">
            Ready to transform your space? Reach out for a free consultation. We would love to hear about your project.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-10"
          >
            <div className="space-y-6">
              <a 
                href="tel:+918976637493" 
                className="flex items-center gap-5 group"
                data-testid="link-phone"
              >
                <div className="w-14 h-14 border border-primary/30 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300">
                  <Phone className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-secondary-foreground/50 font-bold mb-1">Phone / WhatsApp</p>
                  <p className="text-lg font-serif">+91 89766 37493</p>
                </div>
              </a>
              
              <a 
                href="mailto:crpmumbai15@gmail.com" 
                className="flex items-center gap-5 group"
                data-testid="link-email"
              >
                <div className="w-14 h-14 border border-primary/30 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300">
                  <Mail className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-secondary-foreground/50 font-bold mb-1">Email</p>
                  <p className="text-lg font-serif">crpmumbai15@gmail.com</p>
                </div>
              </a>
              
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 border border-primary/30 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-secondary-foreground/50 font-bold mb-1">Studio Location</p>
                  <p className="text-lg font-serif">Mumbai, Maharashtra, India</p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="w-14 h-14 border border-primary/30 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-secondary-foreground/50 font-bold mb-1">Working Hours</p>
                  <p className="text-lg font-serif">Mon - Sat: 9:00 AM - 7:00 PM</p>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-white/10">
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white font-medium uppercase tracking-widest text-sm hover:bg-[#20bd5a] transition-colors"
                data-testid="button-whatsapp"
              >
                <SiWhatsapp className="w-5 h-5" />
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-serif mb-4">Quick Enquiry</h3>
              <p className="text-sm text-secondary-foreground/60 font-light">
                Fill in your details and we will get back to you within 24 hours.
              </p>
            </div>
            
            <form 
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const formData = new FormData(form);
                const name = formData.get('name');
                const phone = formData.get('phone');
                const message = formData.get('message');
                const projectType = formData.get('projectType');
                const whatsappMsg = `Hi, I'm ${name}. I need ${projectType}. ${message}. My phone: ${phone}`;
                window.open(`https://wa.me/918976637493?text=${encodeURIComponent(whatsappMsg)}`, '_blank');
              }}
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  className="w-full px-5 py-4 bg-white/5 border border-white/15 text-secondary-foreground placeholder:text-secondary-foreground/40 text-sm focus:outline-none focus:border-primary transition-colors"
                  data-testid="input-name"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  required
                  className="w-full px-5 py-4 bg-white/5 border border-white/15 text-secondary-foreground placeholder:text-secondary-foreground/40 text-sm focus:outline-none focus:border-primary transition-colors"
                  data-testid="input-phone"
                />
              </div>
              <input
                type="email"
                name="email"
                placeholder="Email (Optional)"
                className="w-full px-5 py-4 bg-white/5 border border-white/15 text-secondary-foreground placeholder:text-secondary-foreground/40 text-sm focus:outline-none focus:border-primary transition-colors"
                data-testid="input-email"
              />
              <select
                name="projectType"
                required
                className="w-full px-5 py-4 bg-white/5 border border-white/15 text-secondary-foreground/70 text-sm focus:outline-none focus:border-primary transition-colors appearance-none"
                data-testid="select-project-type"
              >
                <option value="">Select Furniture Type</option>
                <option value="Custom Sofa Set">Custom Sofa Set</option>
                <option value="Dining Table">Dining Table</option>
                <option value="Bed & Bedroom Furniture">Bed & Bedroom Furniture</option>
                <option value="Wardrobe & Storage">Wardrobe & Storage</option>
                <option value="TV Unit">TV Unit</option>
                <option value="Modular Kitchen">Modular Kitchen</option>
                <option value="Office Furniture">Office Furniture</option>
                <option value="Other Custom Furniture">Other Custom Furniture</option>
              </select>
              <textarea
                name="message"
                placeholder="Tell us about your project..."
                rows={4}
                required
                className="w-full px-5 py-4 bg-white/5 border border-white/15 text-secondary-foreground placeholder:text-secondary-foreground/40 text-sm focus:outline-none focus:border-primary transition-colors resize-none"
                data-testid="textarea-message"
              />
              <button
                type="submit"
                className="w-full px-8 py-4 bg-primary text-primary-foreground font-medium uppercase tracking-widest text-sm hover:bg-primary/90 transition-colors"
                data-testid="button-submit"
              >
                Send Enquiry via WhatsApp
              </button>
            </form>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-20 pt-12 border-t border-white/10"
        >
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-primary mb-6 text-center">Areas We Serve in Mumbai</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {areas.map((area) => (
              <span 
                key={area} 
                className="px-4 py-2 border border-white/10 text-xs uppercase tracking-wider text-secondary-foreground/60 hover:border-primary/50 hover:text-primary transition-all duration-300"
              >
                {area}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
