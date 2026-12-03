import { useCallback, useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import LeadFormCard from '../components/LeadFormCard';
import Services from '../components/Services';
import Destinations from '../components/Destinations';
import Trust from '../components/Trust';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import Toast from '../components/ui/Toast';
import Reveal from '../components/ui/Reveal';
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
      quoteEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
      quoteEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
        <Hero />

        {/* Lead Form Section placed directly above Our Services */}
        <section
          aria-label="Create Lead Form"
          className="bg-[#F7F8FB] pt-12 sm:pt-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <LeadFormCard
                id={SITE_CONTENT.quoteForm.id}
                showCardHeader
                prefilledDestination={prefilledTo}
                prefilledInquiry={prefilledInquiry}
                draftStorageKey="rjit_home_lead_draft_v1"
                onSuccessToast={setToast}
                className="rounded-2xl border-slate-200/80 shadow-soft"
              />
            </Reveal>
          </div>
        </section>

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
