import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Clock, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import LeadFormCard from './LeadFormCard';

const BADGE_ICONS = [ShieldCheck, Sparkles, MapPin, Clock];

export default function Hero({
  prefilledTo,
  prefilledInquiry,
  onQuoteToast,
}) {
  const slides = SITE_CONTENT.hero.backgroundImages || [
    {
      src: SITE_CONTENT.hero.backgroundImage,
      alt: SITE_CONTENT.hero.backgroundAlt,
    },
  ];
  const intervalMs = SITE_CONTENT.hero.carouselIntervalMs ?? 1600;
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion || slides.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [intervalMs, shouldReduceMotion, slides.length]);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-neutral-950 pb-14 pt-10 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20"
    >
      {/* Background Image Carousel */}
      <div aria-hidden="true" className="absolute inset-0">
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <motion.img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: shouldReduceMotion ? 1 : isActive ? 1.03 : 1,
              }}
              transition={{
                opacity: { duration: 0.65, ease: 'easeInOut' },
                scale: { duration: 1.8, ease: 'easeOut' },
              }}
              className="absolute inset-0 h-full w-full object-cover object-center"
              fetchPriority={index === 0 ? 'high' : 'auto'}
            />
          );
        })}
      </div>

      {/* Subtle Neutral Scrim for Text Readability (No Blue Tint) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-black/15"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 sm:gap-10 xl:grid-cols-12 xl:items-center">
          {/* Left Hero Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="xl:col-span-4"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F4B740]/45 bg-black/55 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F4B740] shadow-sm backdrop-blur-md sm:px-4 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F4B740]" />
              <span>{SITE_CONTENT.hero.eyebrow}</span>
            </div>

            <h1 className="mt-5 font-serif text-[2rem] font-semibold leading-[1.12] tracking-tight text-white drop-shadow-sm sm:mt-6 sm:text-5xl">
              {SITE_CONTENT.hero.headlineLead}{' '}
              <span className="block text-[#F4B740]">
                {SITE_CONTENT.hero.headlineAccent}
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-100 sm:mt-5 sm:text-base">
              {SITE_CONTENT.hero.subtitle}
            </p>

            {/* Trust Badges */}
            <div className="mt-6 grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 sm:mt-7">
              {SITE_CONTENT.hero.trustBadges.map((badge, index) => {
                const Icon = BADGE_ICONS[index % BADGE_ICONS.length];
                return (
                  <motion.div
                    key={badge}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.15 + index * 0.08 }}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-black/55 px-3 py-2.5 text-xs font-medium text-white shadow-sm backdrop-blur-md"
                  >
                    <Icon
                      className="h-4 w-4 shrink-0 text-[#F4B740]"
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{badge}</span>
                  </motion.div>
                );
              })}
            </div>

            {/* Subtle Carousel Slide Indicators */}
            <div
              aria-hidden="true"
              className="mt-5 flex items-center gap-1.5"
            >
              {slides.map((slide, index) => (
                <span
                  key={slide.src}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? 'w-6 bg-[#F4B740]'
                      : 'w-1.5 bg-white/35'
                  }`}
                />
              ))}
            </div>
          </motion.div>

          {/* Right Create Lead Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="xl:col-span-8"
          >
            <LeadFormCard
              id={SITE_CONTENT.quoteForm.id}
              showCardHeader
              prefilledDestination={prefilledTo}
              prefilledInquiry={prefilledInquiry}
              draftStorageKey="rjit_home_lead_draft_v1"
              onSuccessToast={onQuoteToast}
              className="rounded-2xl border-white/40 shadow-glass"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
