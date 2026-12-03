import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  FileCheck2,
  PhoneCall,
  Plane,
} from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import Reveal from './ui/Reveal';

const ICON_MAP = {
  Plane,
  FileCheck2,
  Building2,
  Compass,
};

export default function Services({
  activeServiceId = 'flights',
  onSelectService,
  onInquireService,
}) {
  const activeService =
    SITE_CONTENT.services.items.find((s) => s.id === activeServiceId) ||
    SITE_CONTENT.services.items[0];
  const ActiveIcon = ICON_MAP[activeService.icon] || Plane;

  return (
    <section
      id={SITE_CONTENT.services.id}
      className="scroll-mt-24 bg-[#F7F8FB] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#4DA3FF]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1F3A]">
            {SITE_CONTENT.services.label}
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#0B1F3A] sm:text-4xl">
            {SITE_CONTENT.services.title}
          </h2>
          <p className="mt-3 text-base text-slate-600">
            {SITE_CONTENT.services.subtitle}
          </p>
        </Reveal>

        {/* 4 Service Cards — each mapped to its own #slug anchor */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {SITE_CONTENT.services.items.map((service, index) => {
            const Icon = ICON_MAP[service.icon] || Plane;
            const isSelected = service.id === activeService.id;

            return (
              <Reveal key={service.id} delay={index * 0.08}>
                <article
                  id={service.slug}
                  className={`group flex h-full scroll-mt-24 flex-col rounded-2xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover ${
                    isSelected
                      ? 'border-[#F4B740] ring-2 ring-[#F4B740]/35 shadow-card-hover'
                      : 'border-slate-200/80 shadow-soft hover:border-[#4DA3FF]/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#0B1F3A] to-[#132D52] text-[#F4B740] shadow-sm transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                      {service.navLabel}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-xl font-semibold text-[#0B1F3A]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectService && onSelectService(service.id)}
                      aria-pressed={isSelected}
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#4DA3FF] rounded ${
                        isSelected
                          ? 'text-[#0B1F3A]'
                          : 'text-[#0B1F3A]/75 hover:text-[#0B1F3A]'
                      }`}
                    >
                      <span>{isSelected ? 'Viewing Details' : 'View Details'}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onInquireService && onInquireService(service)
                      }
                      className="rounded-full bg-[#FEF7E6] px-3 py-1 text-xs font-semibold text-[#9A6700] transition hover:bg-[#F4B740] hover:text-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#F4B740]"
                    >
                      Inquire
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Dedicated Mapped Content Panel for the Active Service */}
        <Reveal delay={0.1}>
          <div
            role="region"
            aria-label={`${activeService.title} details`}
            className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft"
          >
            {/* Quick Service Tab Switcher */}
            <div className="flex flex-wrap gap-2 border-b border-slate-200 bg-slate-50/70 px-5 py-3 sm:px-7">
              {SITE_CONTENT.services.items.map((service) => {
                const active = service.id === activeService.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => onSelectService && onSelectService(service.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#4DA3FF] ${
                      active
                        ? 'bg-[#0B1F3A] text-white shadow-sm'
                        : 'bg-white text-slate-600 hover:bg-slate-100 hover:text-[#0B1F3A]'
                    }`}
                  >
                    {service.navLabel}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#FEF7E6] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#9A6700]">
                  <ActiveIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{activeService.tagline}</span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#0B1F3A] sm:text-3xl">
                  {activeService.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {activeService.details}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onInquireService && onInquireService(activeService)
                    }
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F4B740] px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#E2A329] focus:outline-none focus:ring-2 focus:ring-[#F4B740]"
                  >
                    <span>{activeService.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <a
                    href={SITE_CONTENT.contactInfo.phoneHref}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-[#0B1F3A] transition hover:border-[#4DA3FF] hover:bg-slate-50"
                  >
                    <PhoneCall
                      className="h-4 w-4 text-[#4DA3FF]"
                      aria-hidden="true"
                    />
                    <span>{SITE_CONTENT.contactInfo.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-[#F7F8FB] p-5 sm:p-6 lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1F3A]/70">
                  Included with {activeService.navLabel}
                </p>
                <ul className="mt-4 space-y-3">
                  {activeService.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
