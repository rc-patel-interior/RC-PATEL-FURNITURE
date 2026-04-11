import { motion } from "framer-motion";
import rcLogoPath from "@assets/IMG-20250402-WA0050_1775819150322.jpg";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1400&h=1000&fit=crop&auto=format&q=85";

export default function HeroSection() {
  return (
    <section id="hero" className="relative w-full overflow-hidden">

      {/* ═══ MOBILE LAYOUT (< md) ══════════════════════════════════ */}
      <div className="md:hidden flex flex-col">
        {/* Image panel — full width on mobile */}
        <div className="relative w-full h-[56vw] min-h-[220px] max-h-[340px]">
          <img
            src={HERO_IMAGE}
            alt="Luxury custom sofa — R.C. Patel Furniture Mumbai"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-secondary/20 via-secondary/30 to-secondary/90" />
          {/* small logo badge */}
          <div className="absolute bottom-4 right-4">
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 rounded-full bg-secondary/70" />
              <img src={rcLogoPath} alt="RC Logo" className="w-full h-full object-cover rounded-full" style={{ mixBlendMode: "multiply", filter: "contrast(1.1) saturate(1.2)" }} />
            </div>
          </div>
        </div>

        {/* Text panel */}
        <div className="bg-secondary text-white px-6 py-10 pb-16 flex flex-col gap-6">
          <span className="text-primary font-bold uppercase tracking-[0.25em] text-[10px] border border-primary/40 px-3 py-1 w-fit">
            MUMBAI'S PREMIER ATELIER
          </span>
          <h1 className="font-serif font-medium leading-[1.1] text-4xl">
            Bespoke <br />
            <em className="not-italic text-primary italic font-light">Heirloom</em>
            <br /> Furniture
          </h1>
          <p className="text-white/70 font-light text-[15px] leading-relaxed">
            Handcrafted with precision by R.C. Patel Interior. We build luxury custom furniture that transforms houses into extraordinary homes.
          </p>
          <div className="flex flex-col gap-3">
            <a href="#contact" className="px-7 py-4 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-[0.2em] text-center hover:bg-primary/90 transition-colors">
              Consult With Us
            </a>
            <a href="#services" className="px-7 py-4 border border-white/25 text-white text-xs font-bold uppercase tracking-[0.2em] text-center hover:bg-white/10 transition-colors">
              View Collections
            </a>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
            {[{ v: "10+", l: "Years" }, { v: "200+", l: "Projects" }, { v: "100%", l: "Satisfied" }].map(({ v, l }) => (
              <div key={l} className="text-center">
                <p className="text-2xl font-serif text-primary">{v}</p>
                <p className="text-[9px] uppercase tracking-[0.15em] text-white/40 mt-1 font-bold">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ DESKTOP LAYOUT (≥ md) ══════════════════════════════════ */}
      <div className="hidden md:flex min-h-screen">

        {/* Left panel */}
        <div className="relative z-10 flex flex-col justify-center bg-secondary text-white w-[52%] px-16 lg:px-20 py-28">
          <span className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary via-primary/60 to-transparent" />

          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-block text-primary font-bold uppercase tracking-[0.25em] text-[11px] mb-7 border border-primary/40 px-3 py-1 w-fit"
          >
            MUMBAI'S PREMIER ATELIER
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif font-medium leading-[1.08] text-6xl lg:text-7xl"
          >
            Bespoke <br />
            <em className="not-italic text-primary italic font-light">Heirloom</em>
            <br /> Furniture
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-7 max-w-sm text-white/70 font-light text-base lg:text-lg leading-relaxed"
          >
            Handcrafted with precision by R.C. Patel Interior. We build luxury custom furniture that transforms houses into extraordinary homes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a href="#contact" className="px-8 py-4 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-[0.2em] hover:bg-primary/90 transition-colors">
              Consult With Us
            </a>
            <a href="#services" className="px-8 py-4 border border-white/25 text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-white/10 transition-colors">
              View Collections
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-14 pt-10 border-t border-white/10 grid grid-cols-3 gap-6"
          >
            {[{ v: "10+", l: "Years" }, { v: "200+", l: "Projects" }, { v: "100%", l: "Satisfaction" }].map(({ v, l }) => (
              <div key={l}>
                <p className="text-3xl font-serif text-primary">{v}</p>
                <p className="text-[10px] uppercase tracking-[0.18em] text-white/45 mt-1 font-bold">{l}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right panel — full-bleed photo */}
        <div className="relative flex-1">
          <img
            src={HERO_IMAGE}
            alt="Luxury custom sofa in a modern Mumbai living room"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/25 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

          {/* Floating brand badge — top-left of image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="absolute top-14 left-10 bg-black/50 backdrop-blur-sm border border-white/10 px-5 py-3"
          >
            <p className="text-white/50 text-[9px] uppercase tracking-[0.2em] font-bold">Since 2014</p>
            <p className="text-white text-sm font-serif mt-0.5">R.C. Patel Interior</p>
          </motion.div>

          {/* Logo badge — bottom-right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="absolute bottom-14 right-12"
          >
            <div className="relative w-36 h-36">
              <div className="absolute inset-0 rounded-full bg-secondary/70"
                style={{ boxShadow: "0 0 40px 8px rgba(200,146,26,0.18)" }} />
              <img
                src={rcLogoPath}
                alt="R.C. Patel Logo"
                className="w-full h-full object-cover rounded-full"
                style={{ filter: "contrast(1.15) saturate(1.2)", mixBlendMode: "multiply" }}
              />
            </div>
          </motion.div>

          {/* Scroll hint */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/30 text-[10px] uppercase tracking-widest font-mono flex items-center gap-2 pointer-events-none">
            <span className="w-8 h-px bg-white/30" />
            Scroll to explore
            <span className="w-8 h-px bg-white/30" />
          </div>
        </div>
      </div>
    </section>
  );
}
