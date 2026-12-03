import { ArrowUpRight } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import Reveal from './ui/Reveal';

export default function Destinations({ onSelectDestination }) {
  return (
    <section
      id={SITE_CONTENT.destinations.id}
      className="scroll-mt-24 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded-full bg-[#FEF7E6] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#9A6700]">
              {SITE_CONTENT.destinations.label}
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#0B1F3A] sm:text-4xl">
              {SITE_CONTENT.destinations.title}
            </h2>
          </div>
          <p className="text-sm text-slate-500">
            Click any destination to prefill your personalized quote.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {SITE_CONTENT.destinations.items.map((dest, index) => {
            const spanClass =
              index < 2
                ? 'lg:col-span-3'
                : index === 4
                  ? 'sm:col-span-2 lg:col-span-2'
                  : 'lg:col-span-2';

            return (
              <Reveal key={dest.id} delay={index * 0.07} className={spanClass}>
                <button
                  type="button"
                  onClick={() => onSelectDestination(dest.prefillValue)}
                  className="group relative block h-72 w-full overflow-hidden rounded-2xl bg-[#0B1F3A] text-left shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover focus:outline-none focus:ring-2 focus:ring-[#F4B740] focus:ring-offset-2 sm:h-80"
                >
                  <img
                    src={dest.image}
                    alt={dest.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#071528]/90 via-[#0B1F3A]/35 to-transparent"
                  />

                  <div className="absolute left-4 top-4">
                    <span className="inline-flex items-center rounded-full border border-white/25 bg-[#0B1F3A]/60 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-white backdrop-blur-md">
                      {SITE_CONTENT.destinations.tag}
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6">
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-white">
                        {dest.name}
                      </h3>
                      <p className="mt-1 text-sm text-slate-200">{dest.cities}</p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition group-hover:bg-[#F4B740] group-hover:text-[#0B1F3A]">
                      <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
