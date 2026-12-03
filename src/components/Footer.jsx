import { Link } from 'react-router-dom';
import { Mail, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';

export default function Footer() {
  const handleQuickLinkClick = (e, href) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();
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
    <footer className="bg-[#071528] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 shadow-sm">
                <img
                  src={SITE_CONTENT.brand.logoSrc}
                  alt={SITE_CONTENT.brand.logoAlt}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-serif text-lg font-semibold text-white">
                  {SITE_CONTENT.brand.name}
                </p>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#F4B740]">
                  {SITE_CONTENT.brand.tag}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {SITE_CONTENT.footer.description}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={SITE_CONTENT.contactInfo.facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="RJ International Travels on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition hover:border-[#4DA3FF] hover:bg-[#4DA3FF]/15 hover:text-white"
              >
                <svg
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.3l.7-3H13v-1.5c0-.28.22-.5.5-.5z" />
                </svg>
              </a>
              <a
                href={SITE_CONTENT.contactInfo.footerWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition hover:border-emerald-400 hover:bg-emerald-500/15 hover:text-emerald-300"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {SITE_CONTENT.footer.quickLinksTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_CONTENT.footer.quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleQuickLinkClick(e, link.href)}
                    className="transition hover:text-[#F4B740]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  to={SITE_CONTENT.footer.agentPortalLink.to}
                  className="transition hover:text-[#F4B740]"
                >
                  {SITE_CONTENT.footer.agentPortalLink.label}
                </Link>
              </li>
            </ul>
          </div>

          {/* We're Here to Help Column */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {SITE_CONTENT.footer.helpTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={SITE_CONTENT.contactInfo.phoneHref}
                  className="inline-flex items-center gap-2.5 text-slate-200 transition hover:text-[#F4B740]"
                >
                  <Phone className="h-4 w-4 text-[#4DA3FF]" aria-hidden="true" />
                  <span>{SITE_CONTENT.contactInfo.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONTENT.contactInfo.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-200 transition hover:text-[#F4B740]"
                >
                  <MessageCircle
                    className="h-4 w-4 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONTENT.contactInfo.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:bookings@rjit.ca"
                  className="inline-flex items-center gap-2.5 text-slate-200 transition hover:text-[#F4B740]"
                >
                  <Mail className="h-4 w-4 text-[#F4B740]" aria-hidden="true" />
                  <span>bookings@rjit.ca</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pb-14 pt-6 text-xs text-slate-400 sm:flex-row sm:pb-0">
          <p>{SITE_CONTENT.brand.copyright}</p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-medium text-[#F4B740]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{SITE_CONTENT.brand.shortTag}</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
