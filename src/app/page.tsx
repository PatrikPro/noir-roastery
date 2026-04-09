import GrainOverlay from "@/components/ui/GrainOverlay";
import HeroSection from "@/components/sections/HeroSection";
import SignatureDrinksSection from "@/components/sections/SignatureDrinksSection";
import RoastStorySection from "@/components/sections/RoastStorySection";
import FeaturedBeansSection from "@/components/sections/FeaturedBeansSection";
import AtmosphereSection from "@/components/sections/AtmosphereSection";
import MenuPreviewSection from "@/components/sections/MenuPreviewSection";
import VisitSection from "@/components/sections/VisitSection";

export default function Home() {
  return (
    <>
      <GrainOverlay />
      <HeroSection />
      <SignatureDrinksSection />
      <RoastStorySection />
      <FeaturedBeansSection />
      <AtmosphereSection />
      <MenuPreviewSection />
      <VisitSection />
    </>
  );
}
