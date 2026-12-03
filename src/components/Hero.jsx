import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SITE_CONTENT } from '../data/content';

const BADGE_ICONS = [ShieldCheck, Sparkles, MapPin, Clock];

export default function Hero() {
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

  const scrollToForm = (e) => {
    e.preventDefault();
    const target = document.getElementById(SITE_CONTENT.quoteForm.id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[72vh] items-center overflow-hidden bg-neutral-950 py-16 sm:min-h-[78vh] sm:py-24"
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
      <div aria-hidden="true" className="absolute inset-0 bg-black/35" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/40 to-black/65"
      />

      <div className="relative mx-auto w-full max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex max-w-3xl flex-col items-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F4B740]/45 bg-black/55 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F4B740] shadow-sm backdrop-blur-md sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F4B740]" />
            <span>{SITE_CONTENT.hero.eyebrow}</span>
          </div>

          <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
            {SITE_CONTENT.hero.headlineLead}{' '}
            <span className="block text-[#F4B740] sm:inline">
              {SITE_CONTENT.hero.headlineAccent}
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-100 sm:text-lg">
            {SITE_CONTENT.hero.subtitle}
          </p>

          {/* Hero CTAs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`#${SITE_CONTENT.quoteForm.id}`}
              onClick={scrollToForm}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#F4B740] px-6 py-3 text-sm font-semibold text-[#0B1F3A] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#E2A329] focus:outline-none focus:ring-2 focus:ring-[#F4B740] focus:ring-offset-2 focus:ring-offset-black"
            >
              <span>{SITE_CONTENT.navbar.ctaLabel}</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={SITE_CONTENT.contactInfo.phoneHref}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/30 bg-black/50 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition hover:border-white/60 hover:bg-black/65 focus:outline-none focus:ring-2 focus:ring-white"
            >
              <Phone className="h-4 w-4 text-[#F4B740]" aria-hidden="true" />
              <span>{SITE_CONTENT.contactInfo.phoneDisplay}</span>
            </a>
          </div>

          {/* Trust Badges */}
          <div className="mt-8 grid w-full max-w-2xl grid-cols-2 gap-2.5 sm:grid-cols-4">
            {SITE_CONTENT.hero.trustBadges.map((badge, index) => {
              const Icon = BADGE_ICONS[index % BADGE_ICONS.length];
              return (
                <motion.div
                  key={badge}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.15 + index * 0.08 }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-black/55 px-3 py-2.5 text-xs font-medium text-white shadow-sm backdrop-blur-md"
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
          <div aria-hidden="true" className="mt-7 flex items-center gap-1.5">
            {slides.map((slide, index) => (
              <span
                key={slide.src}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === activeIndex ? 'w-6 bg-[#F4B740]' : 'w-1.5 bg-white/40'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
