import {
  ArrowRight,
  CalendarCheck,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Mail,
  MapPin,
  MessageCircle,
  Star,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { CONTACT_INFO } from '../data/contactConfig';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language, PackageId } from '../types/agency';

interface LandingPageProps {
  lang: Language;
  onOpenConsult: (pkg?: PackageId) => void;
  onOpenPortal: () => void;
}

export function LandingPage({ lang, onOpenConsult, onOpenPortal }: LandingPageProps) {
  const t = TRANSLATIONS[lang];
  const [selectedCategoryIdx, setSelectedCategoryIdx] = useState<number>(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const testimonialSliderRef = useRef<HTMLDivElement>(null);

  const scrollSlider = (dir: 'prev' | 'next') => {
    const el = sliderRef.current;
    if (!el) return;
    const step = 320;
    el.scrollBy({ left: dir === 'next' ? step : -step, behavior: 'smooth' });
  };

  const scrollTestimonialSlider = (dir: 'prev' | 'next') => {
    const el = testimonialSliderRef.current;
    if (!el) return;
    const step = 360;
    el.scrollBy({ left: dir === 'next' ? step : -step, behavior: 'smooth' });
  };

  const categories = t.portfolio.categories;
  const activeCategory = categories[selectedCategoryIdx] ?? categories[0];

  const filteredPortfolio =
    selectedCategoryIdx === 0
      ? t.portfolio.items
      : t.portfolio.items.filter((item) => item.category === activeCategory);

  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[var(--border-color)] px-4 py-12 sm:px-6 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex min-w-0 flex-col justify-center lg:col-span-6">
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              {t.hero.titleStart}{' '}
              <span className="bg-gradient-to-r from-brand-500 to-brand-400 bg-clip-text text-transparent">
                {t.hero.titleHighlight}
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:mt-5 sm:text-lg">
              {t.hero.subtitle}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <button
                type="button"
                onClick={() => onOpenConsult('annual')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/20 transition hover:bg-brand-700 sm:w-auto"
              >
                {t.hero.ctaPrimary}
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenPortal}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-surface)] px-6 py-3.5 text-sm font-semibold transition hover:bg-[var(--bg-muted)] sm:w-auto"
              >
                {t.hero.ctaSecondary}
              </button>
            </div>
          </div>

          {/* Hero Image (on top for mobile/tablet, right column matching height for desktop) */}
          <div className="order-first min-w-0 lg:order-last lg:col-span-6">
            <div className="h-full w-full overflow-hidden rounded-3xl">
              <img
                src="/heroimage.png"
                alt="TrendOnTrack Instagram Management & AI Content Creation"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio & Before-After Showcase */}
      <section id="portfolio" className="px-4 py-12 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-6">
            <div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
                {t.portfolio.title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat, idx) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategoryIdx(idx)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition sm:px-3.5 ${
                    selectedCategoryIdx === idx
                      ? 'bg-brand-600 text-white'
                      : 'border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {cat}
                </button>
              ))}

              <div className="ml-auto hidden items-center gap-1.5 sm:flex">
                <button
                  type="button"
                  onClick={() => scrollSlider('prev')}
                  aria-label="Previous portfolio slide"
                  className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm transition hover:bg-[var(--bg-muted)]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollSlider('next')}
                  aria-label="Next portfolio slide"
                  className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm transition hover:bg-[var(--bg-muted)]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div
            ref={sliderRef}
            className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scroll-smooth sm:mt-10 sm:gap-5"
          >
            {filteredPortfolio.map((item) => (
              <article
                key={item.id}
                className="group relative aspect-[9/16] w-[72vw] max-w-[285px] shrink-0 snap-start overflow-hidden rounded-3xl border-2 border-[var(--border-color)] bg-[var(--bg-surface)] shadow-lg sm:w-[270px] lg:w-[285px]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                {/* Top & Bottom Scrims for Corner Readability */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />

                {/* Top Corners: Category & Growth Statistic */}
                <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-1.5">
                  <span className="truncate rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold leading-tight text-slate-900 backdrop-blur-sm">
                    {item.category}
                  </span>
                  <span className="shrink-0 rounded-full bg-emerald-500 px-2.5 py-1 text-[10px] font-bold leading-tight text-white shadow-sm">
                    {item.metric}
                  </span>
                </div>

                {/* Bottom Corners: Brand Name & Title */}
                <div className="absolute inset-x-4 bottom-4 flex flex-col gap-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-white/85">
                    {item.brand}
                  </p>
                  <h3 className="line-clamp-2 text-base font-bold leading-snug text-white">
                    {item.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section
        id="cara-kerja"
        className="border-y border-[var(--border-color)] bg-[var(--bg-muted)]/50 px-4 py-16 sm:px-6 sm:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t.workflow.title}</h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.workflow.steps.map((step) => (
              <div
                key={step.step}
                className="rounded-3xl border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-md"
              >
                <span className="text-3xl font-black text-brand-500/30">{step.step}</span>
                <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Horizontal Slider */}
      <section id="testimoni" className="px-4 py-12 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
              {t.testimonials.title}
            </h2>

            <div className="hidden items-center gap-1.5 sm:flex">
              <button
                type="button"
                onClick={() => scrollTestimonialSlider('prev')}
                aria-label="Previous testimonial slide"
                className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm transition hover:bg-[var(--bg-muted)]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTestimonialSlider('next')}
                aria-label="Next testimonial slide"
                className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm transition hover:bg-[var(--bg-muted)]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={testimonialSliderRef}
            className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scroll-smooth sm:mt-10 sm:gap-5"
          >
            {t.testimonials.items.map((item) => (
              <article
                key={item.id}
                className="flex w-[84vw] max-w-[340px] shrink-0 snap-start flex-col justify-between rounded-3xl border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-md sm:w-[340px] sm:p-6"
              >
                <div>
                  <div
                    className="flex items-center gap-1 text-amber-400"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-primary)]">
                    “{item.quote}”
                  </p>
                </div>

                <div className="mt-6 border-t border-[var(--border-color)] pt-4">
                  <p className="text-sm font-bold">{item.name}</p>
                  <p className="text-xs text-[var(--text-secondary)]">{item.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2 Pricing Plans: Monthly (250 AUD) & Annual (20% Off) */}
      <section id="harga" className="border-t border-[var(--border-color)] bg-[var(--bg-muted)]/30 px-4 py-12 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">{t.pricing.title}</h2>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-6">
            {t.pricing.plans.map((plan) => (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-3xl border-2 bg-[var(--bg-surface)] p-6 shadow-md sm:p-8 ${
                  plan.popular
                    ? 'border-brand-500 shadow-xl shadow-brand-500/10'
                    : 'border-[var(--border-color)]'
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3.5 left-6 rounded-full bg-[#e65747] px-3.5 py-1 text-xs font-bold text-white">
                    {plan.badge}
                  </span>
                )}

                <div>
                  <h3 className="text-2xl font-bold">{plan.name}</h3>
                  <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{plan.tagline}</p>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="text-4xl font-extrabold text-brand-500">{plan.price}</span>
                    <span className="text-sm font-medium text-[var(--text-secondary)]">
                      {plan.period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                    {plan.billingNote}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-[var(--border-color)] pt-6 text-sm">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenConsult(plan.id)}
                  className={`mt-8 w-full rounded-xl py-3.5 text-sm font-semibold transition ${
                    plan.popular
                      ? 'bg-brand-600 text-white hover:bg-brand-700'
                      : 'border-2 border-[var(--border-color)] bg-[var(--bg-muted)] hover:bg-brand-600 hover:text-white'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className="border-t border-[var(--border-color)] bg-[var(--bg-muted)]/40 px-4 py-16 sm:px-6 sm:py-20"
      >
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight">{t.faq.title}</h2>
          </div>

          <div className="mt-8 space-y-3">
            {t.faq.items.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  <span>{faq.q}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="kontak" className="border-t border-[var(--border-color)] px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t.contact.title}</h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)] sm:text-base">
              {t.contact.subtitle}
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="flex items-start gap-3.5 rounded-2xl border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-sm transition hover:border-brand-500"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500/15 text-brand-500">
                <Mail className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[var(--text-secondary)]">
                  {t.contact.emailLabel}
                </p>
                <p className="mt-0.5 truncate text-sm font-bold">{CONTACT_INFO.email}</p>
              </div>
            </a>

            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3.5 rounded-2xl border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-sm transition hover:border-brand-500"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500/15 text-brand-500">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[var(--text-secondary)]">
                  {t.contact.igLabel}
                </p>
                <p className="mt-0.5 truncate text-sm font-bold">
                  {CONTACT_INFO.instagramHandle}
                </p>
              </div>
            </a>

            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3.5 rounded-2xl border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-sm transition hover:border-brand-500"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[var(--text-secondary)]">
                  {t.contact.waLabel}
                </p>
                <p className="mt-0.5 truncate text-sm font-bold">
                  {CONTACT_INFO.whatsappDisplay}
                </p>
              </div>
            </a>

            <div className="flex items-start gap-3.5 rounded-2xl border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-sm">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-400/15 text-brand-400">
                <MapPin className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[var(--text-secondary)]">
                  {t.contact.areaLabel}
                </p>
                <p className="mt-0.5 text-sm font-bold">
                  {lang === 'id' ? CONTACT_INFO.locationId : CONTACT_INFO.locationEn}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <footer className="border-t border-[var(--border-color)] px-4 py-10 sm:px-6 sm:py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-3xl bg-brand-600 p-6 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-xl font-bold sm:text-2xl">{t.footer.title}</h2>
            <p className="mt-1 text-sm text-brand-100">{t.footer.subtitle}</p>
          </div>
          <div className="flex w-full flex-wrap gap-3 sm:w-auto">
            <button
              type="button"
              onClick={() => onOpenConsult('annual')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#e65747] transition hover:bg-[#fef4f2] sm:w-auto"
            >
              <CalendarCheck className="h-4 w-4" />
              {t.footer.cta}
            </button>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-6xl text-center text-xs text-[var(--text-secondary)]">
          © {new Date().getFullYear()} {t.footer.copyright}
        </p>
      </footer>
    </main>
  );
}
