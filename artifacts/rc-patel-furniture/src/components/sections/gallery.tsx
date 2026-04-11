import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Serene Living Room",
    category: "Living Room",
    description: "Custom L-shaped sofa with walnut coffee table for a Bandra penthouse.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700&h=520&fit=crop&auto=format&q=80",
  },
  {
    title: "Executive Office Suite",
    category: "Office",
    description: "Complete office furniture set including desk, bookshelf, and conference table in Worli.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&h=520&fit=crop&auto=format&q=80",
  },
  {
    title: "Modern Modular Kitchen",
    category: "Modular Kitchen",
    description: "High-gloss modular kitchen with soft-close hardware for a Powai apartment.",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=700&h=520&fit=crop&auto=format&q=80",
  },
  {
    title: "Master Bedroom Suite",
    category: "Bedroom",
    description: "King-size bed with upholstered headboard and matching nightstands in Juhu.",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=700&h=520&fit=crop&auto=format&q=80",
  },
  {
    title: "Entertainment Wall",
    category: "TV Unit",
    description: "Floor-to-ceiling entertainment unit with integrated lighting in Andheri.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=700&h=520&fit=crop&auto=format&q=80",
  },
  {
    title: "Luxury Dining Room",
    category: "Dining Room",
    description: "10-seater solid teak dining table with custom chairs for a Thane villa.",
    image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=700&h=520&fit=crop&auto=format&q=80",
  },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="py-24 md:py-36 bg-muted relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-16 md:mb-20"
        >
          <span className="text-primary font-bold uppercase tracking-[0.25em] text-[11px]">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-serif text-foreground mt-4 leading-tight">
            Featured <em className="not-italic italic text-muted-foreground">Projects</em>
          </h2>
          <p className="mt-5 text-foreground/55 font-light leading-relaxed text-[15px]">
            A glimpse into the homes and spaces we've transformed across Mumbai.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="group relative bg-card overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer"
              data-testid={`card-project-${index}`}
            >
              {/* Photo */}
              <div className="aspect-[4/3] relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                {/* overlay on hover */}
                <div className="absolute inset-0 bg-secondary/70 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full border-2 border-primary flex items-center justify-center">
                    <ArrowUpRight className="w-5 h-5 text-primary" />
                  </div>
                </div>
                {/* category badge */}
                <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-widest px-3 py-1">
                  {project.category}
                </span>
              </div>

              {/* Text */}
              <div className="p-6 border-t border-border">
                <h3 className="text-lg font-serif text-foreground mb-1">{project.title}</h3>
                <p className="text-sm text-muted-foreground font-light leading-relaxed">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <a
            href="https://rcpatel.online/#portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 border border-foreground/20 text-foreground text-xs font-bold uppercase tracking-[0.2em] hover:bg-secondary hover:text-white hover:border-secondary transition-all duration-300"
            data-testid="link-view-all-projects"
          >
            View All Projects
          </a>
        </motion.div>
      </div>
    </section>
  );
}
