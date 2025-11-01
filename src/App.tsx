// import { Toaster } from './components/ui/sonner';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { AuctionSimulation } from './components/AuctionSimulation';
import { PollSection } from './components/PollSection';
import { Gallery } from './components/Gallery';
import { EnquiryForm } from './components/EnquiryForm';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <AuctionSimulation />
      <PollSection />
      <Gallery />
      <EnquiryForm />
      <Footer />
      {/* <Toaster position="top-right" /> */}
    </div>
  );
}
