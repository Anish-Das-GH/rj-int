import { Globe, Headphones, PhoneCall, ShieldCheck } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import Reveal from './ui/Reveal';

const PILLAR_ICONS = [ShieldCheck, Globe, PhoneCall, Headphones];

export default function Trust() {
  return (
    <section
      id={SITE_CONTENT.trust.id}
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-br from-[#071528] via-[#0B1F3A] to-[#132D52] py-16 text-white sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-[#4DA3FF]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#F4B740]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <span className="inline-block rounded-full border border-[#F4B740]/35 bg-[#F4B740]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#F4B740]">
              {SITE_CONTENT.trust.label}
            </span>
            <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              {SITE_CONTENT.trust.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              {SITE_CONTENT.trust.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={SITE_CONTENT.contactInfo.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#F4B740] px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] shadow-md transition hover:-translate-y-0.5 hover:bg-[#E2A329]"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>{SITE_CONTENT.contactInfo.phoneDisplay}</span>
              </a>
              <a
                href="#quote"
                className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
              >
                {SITE_CONTENT.navbar.ctaLabel}
              </a>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {SITE_CONTENT.trust.pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
              return (
                <Reveal key={pillar.title} delay={index * 0.07}>
                  <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition hover:border-[#F4B740]/40 hover:bg-white/10">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4B740]/15 text-[#F4B740]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-serif text-lg font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
