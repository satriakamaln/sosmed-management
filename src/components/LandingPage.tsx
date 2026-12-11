import {
  ArrowRight,
  Bot,
  CalendarCheck,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Layers,
  Star,
  TrendingUp,
  Wand2,
} from 'lucide-react';
import { useRef, useState } from 'react';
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
      <section className="relative overflow-hidden border-b border-[var(--border-color)] px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              {t.hero.titleStart}{' '}
              <span className="bg-gradient-to-r from-brand-500 to-brand-400 bg-clip-text text-transparent">
                {t.hero.titleHighlight}
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenConsult('annual')}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/20 transition hover:bg-brand-700"
              >
                {t.hero.ctaPrimary}
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenPortal}
                className="inline-flex items-center gap-2 rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-surface)] px-6 py-3.5 text-sm font-semibold transition hover:bg-[var(--bg-muted)]"
              >
                {t.hero.ctaSecondary}
              </button>
            </div>
          </div>

          {/* Interactive Hero Preview Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-xl">
              <div className="flex items-center gap-2.5 border-b border-[var(--border-color)] pb-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/15 text-brand-500">
                  <Bot className="h-4 w-4" />
                </span>
                <p className="text-sm font-bold">{t.hero.pipelineTitle}</p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-muted)] p-3.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="flex items-center gap-1.5 text-brand-500">
                      <Wand2 className="h-3.5 w-3.5" /> {t.hero.card1Tag}
                    </span>
                    <span className="text-emerald-600">{t.hero.card1Status}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold">{t.hero.card1Title}</p>
                </div>

                <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-muted)] p-3.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="flex items-center gap-1.5 text-brand-400">
                      <Layers className="h-3.5 w-3.5" /> {t.hero.card2Tag}
                    </span>
                    <span className="text-amber-600">{t.hero.card2Status}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold">{t.hero.card2Title}</p>
                </div>

                <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-muted)] p-3.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="flex items-center gap-1.5 text-emerald-600">
                      <TrendingUp className="h-3.5 w-3.5" /> {t.hero.card3Tag}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-bold">{t.hero.card3Metric}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio & Before-After Showcase */}
      <section id="portfolio" className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {t.portfolio.title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat, idx) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategoryIdx(idx)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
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
            className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 scroll-smooth"
          >
            {filteredPortfolio.map((item) => (
              <article
                key={item.id}
                className="group relative aspect-[9/16] w-[72vw] shrink-0 snap-start overflow-hidden rounded-3xl border-2 border-[var(--border-color)] bg-[var(--bg-surface)] shadow-lg sm:w-[270px] lg:w-[285px]"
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
      <section id="testimoni" className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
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
            className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 scroll-smooth"
          >
            {t.testimonials.items.map((item) => (
              <article
                key={item.id}
                className="flex w-[82vw] shrink-0 snap-start flex-col justify-between rounded-3xl border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-md sm:w-[340px]"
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
      <section id="harga" className="border-t border-[var(--border-color)] bg-[var(--bg-muted)]/30 px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t.pricing.title}</h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {t.pricing.plans.map((plan) => (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-3xl border-2 bg-[var(--bg-surface)] p-8 shadow-md ${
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

      {/* CTA Footer */}
      <footer className="border-t border-[var(--border-color)] px-4 py-12 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-3xl bg-brand-600 p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-bold">{t.footer.title}</h2>
            <p className="mt-1 text-sm text-brand-100">{t.footer.subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onOpenConsult('annual')}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#e65747] transition hover:bg-[#fef4f2]"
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
