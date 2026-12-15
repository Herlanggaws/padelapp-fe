import DownloadSection from "./landing/DownloadSection";
import GallerySection from "./landing/GallerySection";
import HeroSection from "./landing/HeroSection";
import HowItWorksSection from "./landing/HowItWorksSection";
import LandingFooter from "./landing/LandingFooter";
import LandingHeader from "./landing/LandingHeader";
import PlayersSection from "./landing/PlayersSection";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip font-[Lexend,sans-serif]">
      <LandingHeader />
      <main className="flex-1">
        <HeroSection />
        <HowItWorksSection />
        <GallerySection />
        <PlayersSection />
        <DownloadSection />
      </main>
      <LandingFooter />
    </div>
  );
}
