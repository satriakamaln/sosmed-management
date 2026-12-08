import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Language } from '../types/agency';

interface BackToTopButtonProps {
  lang: Language;
}

export function BackToTopButton({ lang }: BackToTopButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={lang === 'id' ? 'Kembali ke atas' : 'Back to top'}
      title={lang === 'id' ? 'Kembali ke atas' : 'Back to top'}
      className={`fixed right-6 bottom-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[var(--border-color)] bg-brand-600 text-white shadow-lg transition-all duration-200 hover:bg-brand-700 ${
        visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
