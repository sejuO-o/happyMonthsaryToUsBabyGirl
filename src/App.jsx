import HeroSection     from "./components/HeroSection";
import Timeline        from "./components/Timeline";
import PolaroidGallery from "./components/PolaroidGallery";
import LoveNote        from "./components/LoveNote";
import ClosingQuote    from "./components/ClosingQuote";
import Footer          from "./components/Footer";

export default function App() {
  return (
    <>
      <HeroSection />
      <Timeline />
      <PolaroidGallery />
      <LoveNote />
      <ClosingQuote />
      <Footer />
    </>
  );
}
