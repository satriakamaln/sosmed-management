import { TrendingUp } from 'lucide-react';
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

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-color)] bg-[var(--bg-surface)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2.5 text-left font-bold tracking-tight"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm">
            <TrendingUp className="h-5 w-5" />
          </span>
          <span className="text-lg">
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
            <a href="#harga" className="transition hover:text-[var(--text-primary)]">
              {t.pricing}
            </a>
            <a href="#faq" className="transition hover:text-[var(--text-primary)]">
              {t.faq}
            </a>
          </nav>
        )}

        <div className="flex items-center gap-2.5">
          {/* Language Switcher EN / ID */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex rounded-xl border border-[var(--border-color)] bg-[var(--bg-muted)] p-0.5 text-xs font-bold"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`rounded-lg px-2.5 py-1.5 transition ${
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
              className={`rounded-lg px-2.5 py-1.5 transition ${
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
            onClick={() => onNavigate(activeView === 'landing' ? 'portal' : 'landing')}
            className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-semibold transition hover:bg-[var(--bg-muted)]"
          >
            {activeView === 'landing' ? t.portal : t.backHome}
          </button>

          {activeView === 'landing' && (
            <button
              type="button"
              onClick={onOpenConsult}
              className="hidden rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 sm:inline-flex"
            >
              {t.consultCta}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
