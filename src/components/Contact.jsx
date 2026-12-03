import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import Reveal from './ui/Reveal';

export default function Contact() {
  return (
    <section
      id={SITE_CONTENT.contact.id}
      className="scroll-mt-24 bg-[#F7F8FB] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#4DA3FF]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1F3A]">
            {SITE_CONTENT.contact.label}
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#0B1F3A] sm:text-4xl">
            {SITE_CONTENT.contact.title}
          </h2>
          <p className="mt-3 text-base text-slate-600">
            {SITE_CONTENT.contact.subtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Offices */}
          <Reveal delay={0}>
            <div className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-card-hover">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1F3A] text-[#F4B740]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-serif text-lg font-semibold text-[#0B1F3A]">
                Our Offices
              </h3>
              <ul className="mt-3 space-y-3 text-sm text-slate-600">
                {SITE_CONTENT.contactInfo.offices.map((office) => (
                  <li key={office.name}>
                    <span className="block font-semibold text-[#0B1F3A]">
                      {office.name}
                    </span>
                    <span>{office.location}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Call & WhatsApp */}
          <Reveal delay={0.07}>
            <div className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-card-hover">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1F3A] text-[#F4B740]">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-serif text-lg font-semibold text-[#0B1F3A]">
                Call &amp; WhatsApp
              </h3>
              <div className="mt-3 flex flex-col gap-3 text-sm">
                <a
                  href={SITE_CONTENT.contactInfo.phoneHref}
                  className="inline-flex items-center gap-2 font-medium text-[#0B1F3A] transition hover:text-[#4DA3FF]"
                >
                  <Phone className="h-4 w-4 text-[#4DA3FF]" aria-hidden="true" />
                  <span>{SITE_CONTENT.contactInfo.phoneDisplay}</span>
                </a>
                <a
                  href={SITE_CONTENT.contactInfo.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-[#0B1F3A] transition hover:text-emerald-600"
                >
                  <MessageCircle
                    className="h-4 w-4 text-emerald-500"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONTENT.contactInfo.whatsappDisplay}</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Email */}
          <Reveal delay={0.14}>
            <div className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-card-hover">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1F3A] text-[#F4B740]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-serif text-lg font-semibold text-[#0B1F3A]">
                Email Us
              </h3>
              <div className="mt-3 flex flex-col gap-2.5 text-sm">
                {SITE_CONTENT.contactInfo.emails.map((email) => (
                  <a
                    key={email.label}
                    href={email.href}
                    className="font-medium text-[#0B1F3A] underline-offset-4 transition hover:text-[#4DA3FF] hover:underline"
                  >
                    {email.label}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Hours */}
          <Reveal delay={0.21}>
            <div className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-card-hover">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1F3A] text-[#F4B740]">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-serif text-lg font-semibold text-[#0B1F3A]">
                Business Hours
              </h3>
              <p className="mt-3 text-sm font-medium text-[#0B1F3A]">
                {SITE_CONTENT.contactInfo.hours}
              </p>
              <p className="mt-1.5 text-xs text-slate-500">
                24/7 Support available for active travelers.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
