import Hero from './components/Hero';
import AlbumGrid from './components/AlbumGrid';
import EmotionalSection from './components/EmotionalSection';
import WhatYouGet from './components/WhatYouGet';
import HowItWorks from './components/HowItWorks';
import OfferBlock from './components/OfferBlock';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import StickyCTA from './components/StickyCTA';
import SocialProofToast from './components/SocialProofToast';

export default function App() {
  return (
    <div className="page">
      <Hero />
      <AlbumGrid />
      <EmotionalSection />
      <WhatYouGet />
      <HowItWorks />
      <OfferBlock />
      <FAQ />
      <FinalCTA />
      <Footer />
      <StickyCTA />
      <SocialProofToast />
    </div>
  );
}