import { useCallback, useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Destinations from '../components/Destinations';
import Trust from '../components/Trust';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import Toast from '../components/ui/Toast';
import { SITE_CONTENT } from '../data/content';

export default function Home() {
  const [prefilledTo, setPrefilledTo] = useState('');
  const [prefilledInquiry, setPrefilledInquiry] = useState(null);
  const [activeServiceId, setActiveServiceId] = useState('flights');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (SITE_CONTENT.services.items.some((s) => s.id === hash)) {
      setActiveServiceId(hash);
    }
  }, []);

  const handleSelectDestination = useCallback((destinationName) => {
    setPrefilledTo(destinationName);
    const quoteEl = document.getElementById(SITE_CONTENT.quoteForm.id);
    if (quoteEl) {
      quoteEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  const handleInquireService = useCallback((service) => {
    setActiveServiceId(service.id);
    setPrefilledInquiry({
      interactionType: service.interactionType,
      noteText: `Service inquiry: ${service.title}`,
      timestamp: Date.now(),
    });
    const quoteEl = document.getElementById(SITE_CONTENT.quoteForm.id);
    if (quoteEl) {
      quoteEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F8FB] text-[#0B1F3A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#F4B740] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0B1F3A] focus:shadow-lg"
      >
        Skip to main content
      </a>
      <Toast toast={toast} onClose={() => setToast(null)} />
      <Navbar onSelectService={setActiveServiceId} />
      <main id="main-content">
        <Hero
          prefilledTo={prefilledTo}
          prefilledInquiry={prefilledInquiry}
          onQuoteToast={setToast}
        />
        <Services
          activeServiceId={activeServiceId}
          onSelectService={setActiveServiceId}
          onInquireService={handleInquireService}
        />
        <Destinations onSelectDestination={handleSelectDestination} />
        <Trust />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
