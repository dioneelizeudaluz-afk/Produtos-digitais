import Hero from './components/Hero';
import AlbumGrid from './components/AlbumGrid';
import WhatYouGet from './components/WhatYouGet';
import OfferBlock from './components/OfferBlock';
import TrustInfo from './components/TrustInfo';
import Footer from './components/Footer';
import StickyCTA from './components/StickyCTA';
import SocialProofToast from './components/SocialProofToast';

export default function App() {
  return (
    <div className="page">
      <Hero />
      <AlbumGrid />
      <WhatYouGet />
      <OfferBlock />
      <TrustInfo />
      <Footer />
      <StickyCTA />
      <SocialProofToast />
    </div>
  );
}