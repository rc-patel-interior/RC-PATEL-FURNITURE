import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, ContactShadows, PerspectiveCamera } from "@react-three/drei";
import { FurnitureModel } from "@/components/3d/furniture-model";
import { Suspense } from "react";
import { CanvasErrorBoundary } from "@/components/3d/canvas-wrapper";

function ThreeDFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="w-32 h-32 mx-auto border-2 border-primary/30 rounded-full flex items-center justify-center">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-primary/60">
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
        </div>
        <p className="text-white/40 text-xs uppercase tracking-widest">3D Preview</p>
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen w-full flex items-center bg-secondary overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/80" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-12 items-center">
        
        <div className="text-white space-y-8 pt-20 md:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block py-1 px-3 border border-primary/50 text-primary font-sans text-xs font-bold uppercase tracking-[0.2em] mb-6">
              MUMBAI'S PREMIER ATELIER
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium leading-[1.1]">
              Bespoke <br />
              <span className="text-primary italic font-light">Heirloom</span> <br />
              Furniture
            </h1>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-white/80 text-lg md:text-xl font-light max-w-md leading-relaxed"
          >
            Handcrafted with precision by R.C. Patel Interior. We build luxury custom furniture that transforms houses into extraordinary homes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <a href="#contact" className="px-8 py-4 bg-primary text-primary-foreground text-sm font-medium uppercase tracking-widest hover:bg-primary/90 transition-colors" data-testid="button-consult">
              Consult with us
            </a>
            <a href="#services" className="px-8 py-4 border border-white/30 text-white text-sm font-medium uppercase tracking-widest hover:bg-white/10 transition-colors" data-testid="button-collections">
              View Collections
            </a>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="h-[500px] md:h-[700px] w-full relative hidden md:block"
        >
          <div className="absolute inset-0 cursor-move">
            <CanvasErrorBoundary fallback={<ThreeDFallback />}>
              <Canvas shadows>
                <PerspectiveCamera makeDefault position={[4, 2, 5]} fov={45} />
                <color attach="background" args={['transparent']} />
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
                <pointLight position={[-10, -10, -10]} intensity={0.5} />
                
                <Suspense fallback={null}>
                  <FurnitureModel />
                  <Environment preset="city" />
                  <ContactShadows position={[0, -1.4, 0]} opacity={0.5} scale={10} blur={2} far={4} />
                </Suspense>
                
                <OrbitControls 
                  enableZoom={false} 
                  enablePan={false}
                  minPolarAngle={Math.PI / 4} 
                  maxPolarAngle={Math.PI / 2}
                  autoRotate
                  autoRotateSpeed={0.5}
                />
              </Canvas>
            </CanvasErrorBoundary>
          </div>
          
          <div className="absolute bottom-10 right-10 flex items-center gap-3 text-white/50 text-xs tracking-widest uppercase font-mono">
            <span className="w-10 h-[1px] bg-white/50"></span>
            Drag to rotate
          </div>
        </motion.div>

      </div>
    </section>
  );
}
