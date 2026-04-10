import { motion } from "framer-motion";
import { Armchair, UtensilsCrossed, BedDouble, DoorOpen, Tv, ChefHat, Briefcase, Sparkles } from "lucide-react";

const services = [
  {
    icon: Armchair,
    title: "Custom Sofa Sets",
    description: "Luxurious handcrafted sofas tailored to your living space. Choose fabrics, dimensions, and cushion firmness."
  },
  {
    icon: UtensilsCrossed,
    title: "Dining Tables",
    description: "Solid wood dining tables built for family gatherings. From intimate 4-seaters to grand 12-seater masterpieces."
  },
  {
    icon: BedDouble,
    title: "Beds & Bedroom",
    description: "King-size beds, side tables, and dressers. Complete bedroom sets crafted for comfort and elegance."
  },
  {
    icon: DoorOpen,
    title: "Wardrobes & Storage",
    description: "Walk-in wardrobes, sliding door closets, and custom storage units maximizing every inch of space."
  },
  {
    icon: Tv,
    title: "TV Units & Entertainment",
    description: "Modern entertainment walls and TV units with concealed wiring, LED backlighting, and smart storage."
  },
  {
    icon: ChefHat,
    title: "Modular Kitchens",
    description: "Sleek, functional kitchen cabinets with premium hardware. Designed for the way you cook and live."
  },
  {
    icon: Briefcase,
    title: "Office Furniture",
    description: "Executive desks, conference tables, and ergonomic workstations for productive work environments."
  },
  {
    icon: Sparkles,
    title: "Custom Creations",
    description: "Have a unique vision? We bring any furniture concept to life. No design is too bold or unconventional."
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 md:py-32 bg-secondary text-secondary-foreground relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      <div className="container mx-auto px-4 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <span className="text-primary font-bold uppercase tracking-[0.2em] text-xs">Our Collections</span>
          <h2 className="text-4xl md:text-5xl font-serif mt-4 leading-tight">
            Furniture Built for <span className="italic text-primary">Your Life</span>
          </h2>
          <p className="mt-6 text-secondary-foreground/70 font-light leading-relaxed">
            From the living room to the boardroom, every piece we create is designed with purpose, built with precision, and finished with love.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="group p-8 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary/30 transition-all duration-500 cursor-pointer"
              data-testid={`card-service-${service.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <service.icon className="w-8 h-8 text-primary mb-6 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-lg font-serif mb-3">{service.title}</h3>
              <p className="text-sm text-secondary-foreground/60 font-light leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
