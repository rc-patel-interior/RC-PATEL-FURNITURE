import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 bg-background relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-10 aspect-[4/5] max-w-md mx-auto lg:mr-auto lg:ml-0"
            >
              <img 
                src="/images/crafting.jpg" 
                alt="Craftsman working on wood" 
                className="w-full h-full object-cover shadow-2xl rounded-sm"
              />
              <div className="absolute -bottom-8 -right-8 w-2/3 aspect-square bg-muted -z-10 rounded-sm"></div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute top-1/4 -right-4 lg:-right-12 bg-white p-8 shadow-xl max-w-[280px] hidden md:block"
            >
              <p className="text-4xl font-serif text-primary mb-2">10+</p>
              <p className="font-sans text-sm font-bold uppercase tracking-wider text-foreground mb-1">Years of Mastery</p>
              <p className="text-muted-foreground text-sm">Perfecting the art of custom furniture making in Mumbai.</p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-primary font-bold uppercase tracking-[0.2em] text-xs mb-4">Our Heritage</h2>
              <h3 className="text-4xl md:text-5xl font-serif text-foreground leading-tight">
                Craftsmanship that <br/><span className="italic text-muted-foreground">stands the test of time.</span>
              </h3>
            </div>
            
            <div className="space-y-6 text-foreground/70 font-light leading-relaxed">
              <p>
                R.C. Patel Furniture is the manufacturing heart of R C Patel Interior. For over a decade, we have been the silent force behind some of Mumbai's most beautifully furnished homes and offices.
              </p>
              <p>
                We don't believe in mass production. Every sofa, dining table, and wardrobe that leaves our workshop is a bespoke creation—designed for your space, built with uncompromising quality, and finished with obsessive attention to detail.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-border">
              <div>
                <p className="text-3xl font-serif text-foreground mb-1">200+</p>
                <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Projects Delivered</p>
              </div>
              <div>
                <p className="text-3xl font-serif text-foreground mb-1">100%</p>
                <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Client Satisfaction</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
