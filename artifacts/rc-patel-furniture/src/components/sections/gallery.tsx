import { motion } from "framer-motion";

const projects = [
  {
    title: "Serene Living Room",
    category: "Living Room",
    description: "Custom L-shaped sofa with walnut coffee table for a Bandra penthouse."
  },
  {
    title: "Executive Office Suite",
    category: "Office",
    description: "Complete office furniture set including desk, bookshelf, and conference table in Worli."
  },
  {
    title: "Modern Kitchen",
    category: "Modular Kitchen",
    description: "High-gloss modular kitchen with soft-close hardware for a Powai apartment."
  },
  {
    title: "Master Bedroom",
    category: "Bedroom",
    description: "King-size bed with upholstered headboard and matching nightstands in Juhu."
  },
  {
    title: "Entertainment Wall",
    category: "TV Unit",
    description: "Floor-to-ceiling entertainment unit with integrated lighting in Andheri."
  },
  {
    title: "Luxury Dining",
    category: "Dining Room",
    description: "10-seater solid teak dining table with custom chairs for a Thane villa."
  }
];

export default function GallerySection() {
  return (
    <section id="gallery" className="py-24 md:py-32 bg-muted relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <span className="text-primary font-bold uppercase tracking-[0.2em] text-xs">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-serif text-foreground mt-4 leading-tight">
            Featured <span className="italic text-muted-foreground">Projects</span>
          </h2>
          <p className="mt-6 text-foreground/60 font-light leading-relaxed">
            A glimpse into the homes and spaces we have transformed across Mumbai.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-card border border-card-border overflow-hidden hover:shadow-xl transition-all duration-500"
              data-testid={`card-project-${index}`}
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-secondary/20 via-primary/10 to-accent/20 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="text-center p-8">
                  <span className="text-6xl font-serif text-primary/20 group-hover:text-primary/40 transition-colors duration-500">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <span className="text-xs font-bold uppercase tracking-widest text-primary">{project.category}</span>
                <h3 className="text-xl font-serif text-foreground mt-2 mb-2">{project.title}</h3>
                <p className="text-sm text-muted-foreground font-light leading-relaxed">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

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
            className="inline-block px-8 py-4 border border-foreground/20 text-foreground text-sm font-medium uppercase tracking-widest hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
            data-testid="link-view-all-projects"
          >
            View All Projects
          </a>
        </motion.div>
      </div>
    </section>
  );
}
