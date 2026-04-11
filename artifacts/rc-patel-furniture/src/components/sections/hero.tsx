import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, ContactShadows, PerspectiveCamera } from "@react-three/drei";
import { FurnitureModel } from "@/components/3d/furniture-model";
import { Suspense, useRef, useState, useEffect } from "react";
import rcLogoPath from "@assets/IMG-20250402-WA0050_1775819150322.jpg";

function checkWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    if (!gl) return false;
    const renderer = (gl as WebGLRenderingContext).getParameter((gl as WebGLRenderingContext).RENDERER);
    if (renderer && renderer.includes("SwiftShader")) return false;
    return true;
  } catch {
    return false;
  }
}

function CSS3DLogo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-200, 200], [12, -12]), { stiffness: 80, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-200, 200], [-15, 15]), { stiffness: 80, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex items-center justify-center"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
      style={{ perspective: 1200 }}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative"
      >
        <motion.div
          animate={{ rotateY: [0, 360] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          style={{ transformStyle: "preserve-3d" }}
          className="w-72 h-72 md:w-80 md:h-80 relative"
        >
          <div
            className="w-full h-full relative overflow-hidden"
            style={{ borderRadius: "50%" }}
          >
            <img
              src={rcLogoPath}
              alt="R.C. Patel Furniture - Gold R Logo"
              width={320}
              height={320}
              className="w-full h-full object-cover"
              style={{
                filter: "contrast(1.2) saturate(1.2) drop-shadow(0 0 20px rgba(200,146,26,0.5))",
                transform: "scale(1.08)",
              }}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "radial-gradient(circle at 50% 50%, transparent 40%, rgba(61,36,16,0.85) 80%, rgba(61,36,16,1) 100%)",
              }}
            />
          </div>
          <div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              boxShadow: "0 0 60px 20px rgba(200,146,26,0.15), inset 0 0 30px rgba(200,146,26,0.08)",
            }}
          />
        </motion.div>
        <motion.div
          className="absolute -bottom-6 left-1/2 w-56 h-6 rounded-full"
          style={{
            x: "-50%",
            background: "radial-gradient(ellipse at center, rgba(0,0,0,0.4) 0%, transparent 70%)",
            filter: "blur(8px)",
          }}
          animate={{ scaleX: [1, 0.88, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </div>
  );
}

function ThreeJSScene() {
  return (
    <Canvas shadows>
      <PerspectiveCamera makeDefault position={[4, 2, 5]} fov={45} />
      <color attach="background" args={["transparent"]} />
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
  );
}

function Visual3D() {
  const [webglSupported, setWebglSupported] = useState<boolean | null>(null);

  useEffect(() => {
    setWebglSupported(checkWebGL());
  }, []);

  if (webglSupported === null) return null;
  if (!webglSupported) return <CSS3DLogo />;
  return (
    <div className="absolute inset-0">
      <ThreeJSScene />
    </div>
  );
}

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen w-full flex items-center bg-secondary overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-12 items-center py-24 md:py-0">

        <div className="text-white space-y-8">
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
            <a
              href="#contact"
              className="px-8 py-4 bg-primary text-primary-foreground text-sm font-medium uppercase tracking-widest hover:bg-primary/90 transition-colors"
              data-testid="button-consult"
            >
              Consult with us
            </a>
            <a
              href="#services"
              className="px-8 py-4 border border-white/30 text-white text-sm font-medium uppercase tracking-widest hover:bg-white/10 transition-colors"
              data-testid="button-collections"
            >
              View Collections
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10"
          >
            {[
              { value: "10+", label: "Years" },
              { value: "200+", label: "Projects" },
              { value: "100%", label: "Satisfaction" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-serif text-primary">{stat.value}</p>
                <p className="text-xs uppercase tracking-widest text-white/50 mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="h-[480px] md:h-[580px] w-full relative"
        >
          <Visual3D />

          <div className="absolute bottom-4 right-4 flex items-center gap-2 text-white/40 text-xs tracking-widest uppercase font-mono pointer-events-none">
            <span className="w-8 h-px bg-white/40" />
            Drag to rotate
          </div>
        </motion.div>

      </div>
    </section>
  );
}
