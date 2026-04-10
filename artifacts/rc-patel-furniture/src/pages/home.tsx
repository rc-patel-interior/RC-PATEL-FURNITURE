import { Helmet } from "react-helmet-async";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import HeroSection from "@/components/sections/hero";
import AboutSection from "@/components/sections/about";
import ServicesSection from "@/components/sections/services";
import ProcessSection from "@/components/sections/process";
import GallerySection from "@/components/sections/gallery";
import ContactSection from "@/components/sections/contact";

export default function Home() {
  // Structured data for Local Business
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    "name": "R.C. Patel Furniture",
    "image": "https://furniture.rcpatel.online/images/hero-bg.jpg",
    "description": "Premium custom furniture brand from Mumbai, India, run by RC Patel Interior studio. Handcrafted bespoke furniture.",
    "telephone": "+918976637493",
    "email": "crpmumbai15@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Mumbai",
      "addressRegion": "Maharashtra",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 19.0760,
      "longitude": 72.8777
    },
    "areaServed": ["Andheri", "Bandra", "Borivali", "Kandivali", "Malad", "Goregaon", "Powai", "Juhu", "Worli", "Lower Parel", "Dadar", "Thane", "Navi Mumbai", "Vashi", "Kharghar", "Ghatkopar", "Mulund", "Chembur"],
    "priceRange": "$$$"
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Helmet>
        <title>R.C. Patel Furniture | Custom Handcrafted Furniture in Mumbai</title>
        <meta name="description" content="Premium custom furniture Mumbai. Handcrafted bespoke furniture maker in Mumbai. Wardrobes, sofas, dining tables, modular kitchens by R.C. Patel Interior." />
        <meta name="keywords" content="custom furniture Mumbai, handcrafted furniture Mumbai, bespoke furniture maker Mumbai, luxury furniture Mumbai, modular kitchens Mumbai, wooden wardrobes" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="R.C. Patel Furniture | Custom Handcrafted Furniture in Mumbai" />
        <meta property="og:description" content="Premium custom furniture Mumbai. Handcrafted bespoke furniture maker in Mumbai." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://furniture.rcpatel.online" />
        <meta property="og:image" content="https://furniture.rcpatel.online/images/hero-bg.jpg" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProcessSection />
        <GallerySection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
