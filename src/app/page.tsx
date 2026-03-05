import HeroSection from "@/components/layout/HeroSection";
import NewsGrid from "@/components/layout/NewsGrid";
import DynamicSection from "@/components/layout/DynamicSection";

export default function Home() {
  return (
    <>
      <HeroSection />

      {/* Decorative separator */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent my-10" />

      <NewsGrid />

      <DynamicSection />
    </>
  );
}
