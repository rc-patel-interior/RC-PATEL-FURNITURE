import { motion } from "framer-motion";
import { MessageSquare, Palette, Hammer, Truck } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Consultation",
    description: "We sit down with you to understand your vision, lifestyle, space dimensions, and budget. Every great piece begins with a conversation."
  },
  {
    number: "02",
    icon: Palette,
    title: "Design & 3D Visualization",
    description: "Our designers create detailed layouts, material palettes, and 3D renderings so you see your furniture before a single cut is made."
  },
  {
    number: "03",
    icon: Hammer,
    title: "Crafting with Quality Materials",
    description: "Skilled artisans bring the design to life using premium hardwoods, imported hardware, and finishes that last generations."
  },
  {
    number: "04",
    icon: Truck,
    title: "Delivery & Installation",
    description: "White-glove delivery and professional installation. We don't leave until every piece is perfectly placed and you are satisfied."
  }
];

export default function ProcessSection() {
  return (
    <section id="process" className="py-24 md:py-32 bg-background relative">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <span className="text-primary font-bold uppercase tracking-[0.2em] text-xs">Our Process</span>
          <h2 className="text-4xl md:text-5xl font-serif text-foreground mt-4 leading-tight">
            From Vision to <span className="italic text-muted-foreground">Reality</span>
          </h2>
          <p className="mt-6 text-foreground/60 font-light leading-relaxed">
            A seamless journey from your first idea to the finished piece standing in your home.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          <div className="hidden md:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-border" />
          
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative text-center"
              data-testid={`step-process-${step.number}`}
            >
              <div className="relative z-10 w-32 h-32 mx-auto mb-8 flex items-center justify-center bg-background border-2 border-primary/20 rounded-full group hover:border-primary transition-colors duration-500">
                <step.icon className="w-10 h-10 text-primary" />
                <span className="absolute -top-3 -right-2 w-8 h-8 bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center rounded-full">
                  {step.number}
                </span>
              </div>
              <h3 className="text-xl font-serif text-foreground mb-3">{step.title}</h3>
              <p className="text-sm text-muted-foreground font-light leading-relaxed max-w-xs mx-auto">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
