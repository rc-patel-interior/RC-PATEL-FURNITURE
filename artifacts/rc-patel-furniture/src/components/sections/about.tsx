import { motion } from "framer-motion";

const CRAFTSMAN_IMAGE =
  "https://images.unsplash.com/photo-1601490741791-8b35fa5b1b37?w=900&h=1100&fit=crop&auto=format&q=85";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-36 bg-background relative overflow-hidden">
      {/* subtle background texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}
      />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* Image column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative"
          >
            <div className="relative z-10 aspect-[4/5] max-w-md mx-auto lg:mr-auto lg:ml-0 overflow-hidden shadow-2xl">
              <img
                src={CRAFTSMAN_IMAGE}
                alt="Skilled craftsman hand-finishing solid wood furniture in Mumbai workshop"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* warm colour grade overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent" />
            </div>

            {/* decorative offset box */}
            <div className="absolute -bottom-6 -right-6 w-2/3 aspect-square bg-muted -z-10" />

            {/* floating stat card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute top-8 -right-4 md:-right-12 bg-white p-6 md:p-8 shadow-2xl max-w-[220px] md:max-w-[260px] border-t-4 border-primary"
            >
              <p className="text-4xl font-serif text-primary mb-1">10+</p>
              <p className="font-bold uppercase tracking-wider text-foreground text-xs mb-2">Years of Mastery</p>
              <p className="text-muted-foreground text-xs leading-relaxed">Perfecting the art of custom furniture making in Mumbai.</p>
            </motion.div>
          </motion.div>

          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="space-y-8"
          >
            <div>
              <span className="text-primary font-bold uppercase tracking-[0.25em] text-[11px]">Our Heritage</span>
              <h2 className="text-4xl md:text-5xl font-serif text-foreground leading-tight mt-4">
                Craftsmanship that <br />
                <em className="not-italic italic text-muted-foreground">stands the test of time.</em>
              </h2>
            </div>

            <div className="space-y-5 text-foreground/65 font-light leading-relaxed text-[15px]">
              <p>
                R.C. Patel Furniture is the manufacturing heart of R C Patel Interior. For over a decade, we have been the silent force behind some of Mumbai's most beautifully furnished homes and offices.
              </p>
              <p>
                We don't believe in mass production. Every sofa, dining table, and wardrobe that leaves our workshop is a bespoke creation — designed for your space, built with uncompromising quality, and finished with obsessive attention to detail.
              </p>
            </div>

            {/* value pills */}
            <div className="flex flex-wrap gap-3 pt-2">
              {["Solid Hardwood", "Lifetime Warranty", "Zero Compromises", "Mumbai-Made"].map((v) => (
                <span key={v} className="px-4 py-2 border border-border text-xs font-bold uppercase tracking-wider text-foreground/60">
                  {v}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-border">
              <div>
                <p className="text-3xl font-serif text-foreground">200+</p>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mt-1">Projects Delivered</p>
              </div>
              <div>
                <p className="text-3xl font-serif text-foreground">100%</p>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mt-1">Client Satisfaction</p>
              </div>
            </div>

            <a
              href="#contact"
              className="inline-block px-8 py-4 bg-secondary text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
            >
              Start Your Project
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
