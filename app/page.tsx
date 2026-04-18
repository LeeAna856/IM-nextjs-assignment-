import { HeroSection } from "@/components/hero";
import { AboutSection } from "@/components/about";
import { ServicesSection } from "@/components/services";

export default function HomePage() {
  return (
    <main className="relative isolate">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
    </main>
  );
}
