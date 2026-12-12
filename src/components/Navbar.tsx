import { Menu, TrendingUp, X } from 'lucide-react';
import { useState } from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../types/agency';

interface NavbarProps {
  activeView: 'landing' | 'portal';
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onNavigate: (view: 'landing' | 'portal') => void;
  onOpenConsult: () => void;
}

export function Navbar({
  activeView,
  lang,
  onChangeLang,
  onNavigate,
  onOpenConsult,
}: NavbarProps) {
  const t = TRANSLATIONS[lang].nav;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavigate = (view: 'landing' | 'portal') => {
    setMobileMenuOpen(false);
    onNavigate(view);
  };

  const handleConsult = () => {
    setMobileMenuOpen(false);
    onOpenConsult();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-color)] bg-[var(--bg-surface)]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-6 sm:py-3.5">
        <button
          type="button"
          onClick={() => handleNavigate('landing')}
          className="flex shrink-0 items-center gap-2 text-left font-bold tracking-tight sm:gap-2.5"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm sm:h-9 sm:w-9">
            <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5" />
          </span>
          <span className="text-base sm:text-lg">
            Trend<span className="text-brand-500">OnTrack</span>
          </span>
        </button>

        {activeView === 'landing' && (
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-sm font-medium text-[var(--text-secondary)] md:flex"
          >
            <a href="#portfolio" className="transition hover:text-[var(--text-primary)]">
              {t.portfolio}
            </a>
            <a href="#cara-kerja" className="transition hover:text-[var(--text-primary)]">
              {t.workflow}
            </a>
            <a href="#testimoni" className="transition hover:text-[var(--text-primary)]">
              {lang === 'id' ? 'Testimoni' : 'Reviews'}
            </a>
            <a href="#harga" className="transition hover:text-[var(--text-primary)]">
              {t.pricing}
            </a>
            <a href="#faq" className="transition hover:text-[var(--text-primary)]">
              {t.faq}
            </a>
            <a href="#kontak" className="transition hover:text-[var(--text-primary)]">
              {t.contact}
            </a>
          </nav>
        )}

        <div className="flex items-center gap-2">
          {/* Language Switcher EN / ID */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex rounded-xl border border-[var(--border-color)] bg-[var(--bg-muted)] p-0.5 text-xs font-bold"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`rounded-lg px-2 py-1.5 transition sm:px-2.5 ${
                lang === 'en'
                  ? 'bg-brand-600 text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('id')}
              className={`rounded-lg px-2 py-1.5 transition sm:px-2.5 ${
                lang === 'id'
                  ? 'bg-brand-600 text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              ID
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleNavigate(activeView === 'landing' ? 'portal' : 'landing')}
            className="hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-semibold transition hover:bg-[var(--bg-muted)] sm:inline-flex"
          >
            {activeView === 'landing' ? t.portal : t.backHome}
          </button>

          {activeView === 'landing' && (
            <button
              type="button"
              onClick={handleConsult}
              className="hidden rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 sm:inline-flex"
            >
              {t.consultCta}
            </button>
          )}

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition hover:bg-[var(--bg-muted)] sm:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-4 sm:hidden">
          {activeView === 'landing' && (
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1 pb-3">
              <a
                href="#portfolio"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
              >
                {t.portfolio}
              </a>
              <a
                href="#cara-kerja"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
              >
                {t.workflow}
              </a>
              <a
                href="#testimoni"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
              >
                {lang === 'id' ? 'Testimoni' : 'Reviews'}
              </a>
              <a
                href="#harga"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
              >
                {t.pricing}
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
              >
                {t.faq}
              </a>
              <a
                href="#kontak"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
              >
                {t.contact}
              </a>
            </nav>
          )}

          <div className="flex flex-col gap-2 border-t border-[var(--border-color)] pt-3">
            <button
              type="button"
              onClick={() => handleNavigate(activeView === 'landing' ? 'portal' : 'landing')}
              className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-muted)] px-4 py-2.5 text-sm font-semibold"
            >
              {activeView === 'landing' ? t.portal : t.backHome}
            </button>

            {activeView === 'landing' && (
              <button
                type="button"
                onClick={handleConsult}
                className="w-full rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white"
              >
                {t.consultCta}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
