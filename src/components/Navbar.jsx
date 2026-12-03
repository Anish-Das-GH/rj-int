import { useEffect, useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE_CONTENT } from '../data/content';

export default function Navbar({ onSelectService }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleAnchorClick = (e, itemOrHref) => {
    const href = typeof itemOrHref === 'string' ? itemOrHref : itemOrHref.href;
    const serviceId =
      typeof itemOrHref === 'string' ? undefined : itemOrHref.serviceId;
    if (!href.startsWith('#')) return;
    e.preventDefault();
    setMobileOpen(false);
    if (serviceId && onSelectService) {
      onSelectService(serviceId);
    }
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/15 bg-[#0B1F3A]/95 py-2.5 shadow-lg backdrop-blur-xl'
          : 'border-b border-white/10 bg-[#0B1F3A]/90 py-3 backdrop-blur-md sm:py-3.5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#top"
          onClick={(e) => handleAnchorClick(e, '#top')}
          className="group flex min-w-0 items-center gap-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4B740]"
        >
          <div className="flex h-10 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1 shadow-md transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-14">
            <img
              src={SITE_CONTENT.brand.logoSrc}
              alt={SITE_CONTENT.brand.logoAlt}
              className="h-full w-full object-contain"
            />
          </div>
          <div className="min-w-0 leading-tight">
            <span className="block truncate font-serif text-sm font-semibold tracking-tight text-white sm:text-lg">
              {SITE_CONTENT.brand.name}
            </span>
            <span className="block truncate text-[9px] font-medium uppercase tracking-[0.12em] text-[#F4B740] sm:text-[10px] sm:tracking-[0.14em]">
              {SITE_CONTENT.brand.tag}
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-5 xl:flex">
          {SITE_CONTENT.navbar.links.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleAnchorClick(e, item)}
              className="whitespace-nowrap rounded-md px-1 py-1 text-[13px] font-medium text-slate-200 transition hover:text-[#F4B740] focus:outline-none focus:ring-2 focus:ring-[#F4B740]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Side Contact & CTA */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={SITE_CONTENT.contactInfo.phoneHref}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white transition hover:border-[#4DA3FF]/50 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[#4DA3FF]"
          >
            <Phone className="h-3.5 w-3.5 text-[#4DA3FF]" aria-hidden="true" />
            <span>{SITE_CONTENT.contactInfo.phoneDisplay}</span>
          </a>
          <a
            href={SITE_CONTENT.contactInfo.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white transition hover:border-emerald-400/50 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          >
            <MessageCircle
              className="h-3.5 w-3.5 text-emerald-400"
              aria-hidden="true"
            />
            <span>{SITE_CONTENT.contactInfo.whatsappDisplay}</span>
          </a>
          <a
            href={SITE_CONTENT.navbar.ctaHref}
            onClick={(e) => handleAnchorClick(e, SITE_CONTENT.navbar.ctaHref)}
            className="inline-flex items-center whitespace-nowrap rounded-full bg-[#F4B740] px-4 py-2 text-xs font-semibold text-[#0B1F3A] shadow-md transition hover:-translate-y-0.5 hover:bg-[#E2A329] focus:outline-none focus:ring-2 focus:ring-[#F4B740] focus:ring-offset-2 focus:ring-offset-[#0B1F3A]"
          >
            {SITE_CONTENT.navbar.ctaLabel}
          </a>
        </div>

        {/* Mobile / Tablet CTA + Hamburger */}
        <div className="flex shrink-0 items-center gap-2 xl:hidden">
          <a
            href={SITE_CONTENT.navbar.ctaHref}
            onClick={(e) => handleAnchorClick(e, SITE_CONTENT.navbar.ctaHref)}
            className="hidden items-center rounded-full bg-[#F4B740] px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] shadow-sm transition hover:bg-[#E2A329] sm:inline-flex lg:hidden"
          >
            {SITE_CONTENT.navbar.ctaLabel}
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-[#F4B740]"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-white/10 bg-[#071528]/95 backdrop-blur-xl xl:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
            >
              {SITE_CONTENT.navbar.links.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item)}
                  className="flex min-h-[44px] items-center rounded-xl px-3 py-2.5 text-sm font-medium text-slate-100 transition hover:bg-white/10 hover:text-[#F4B740] focus:outline-none focus:ring-2 focus:ring-[#F4B740]"
                >
                  {item.label}
                </a>
              ))}

              <div className="mt-3 flex flex-col gap-2.5 border-t border-white/10 pt-4">
                <a
                  href={SITE_CONTENT.navbar.ctaHref}
                  onClick={(e) => handleAnchorClick(e, SITE_CONTENT.navbar.ctaHref)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#F4B740] px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] shadow-sm transition hover:bg-[#E2A329]"
                >
                  {SITE_CONTENT.navbar.ctaLabel}
                </a>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <a
                    href={SITE_CONTENT.contactInfo.phoneHref}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
                  >
                    <Phone className="h-4 w-4 text-[#4DA3FF]" aria-hidden="true" />
                    <span>{SITE_CONTENT.contactInfo.phoneDisplay}</span>
                  </a>
                  <a
                    href={SITE_CONTENT.contactInfo.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{SITE_CONTENT.contactInfo.whatsappDisplay}</span>
                  </a>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
