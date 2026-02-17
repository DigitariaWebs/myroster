import { HeroSection } from "@/components/sections/hero";
import { ConnectSection } from "@/components/sections/connect-section";
import { FeaturesShowcase } from "@/components/sections/features-showcase";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { CareerSection } from "@/components/sections/career-section";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <div id="hero">
          <HeroSection />
        </div>
        
        {/* Connect n'a pas forcément besoin d'ID sauf si tu veux le lier */}
        <ConnectSection />

        <div id="features">
          <FeaturesShowcase />
        </div>

        <div id="testimonials">
          <TestimonialsSection />
        </div>

        <div id="career">
          <CareerSection />
        </div>
      </main>
      <Footer />
    </>
  );
}