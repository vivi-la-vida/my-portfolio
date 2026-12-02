import { StarDivider } from "@/components/ui/StarDivider";
import { HeroSection } from "./components/HeroSection";
import { SelectedWorksSection } from "./components/SelectedWorksSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <div className="home-divider">
        <StarDivider />
      </div>
      <SelectedWorksSection />
    </>
  );
}
