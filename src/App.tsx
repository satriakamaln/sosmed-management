import { useEffect, useState } from 'react';
import { BackToTopButton } from './components/BackToTopButton';
import { ClientPortal } from './components/ClientPortal';
import { ConsultationModal } from './components/ConsultationModal';
import { LandingPage } from './components/LandingPage';
import { Navbar } from './components/Navbar';
import type { Language, PackageId } from './types/agency';

export function App() {
  const [activeView, setActiveView] = useState<'landing' | 'portal'>('landing');
  const [consultOpen, setConsultOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<PackageId>('annual');
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('trendontrack_lang');
      return saved === 'id' || saved === 'en' ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('trendontrack_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const handleOpenConsult = (pkg: PackageId = 'annual') => {
    setSelectedPackage(pkg);
    setConsultOpen(true);
  };

  return (
    <div className="min-h-screen">
      <Navbar
        activeView={activeView}
        lang={lang}
        onChangeLang={setLang}
        onNavigate={setActiveView}
        onOpenConsult={() => handleOpenConsult('annual')}
      />

      {activeView === 'landing' ? (
        <LandingPage
          lang={lang}
          onOpenConsult={handleOpenConsult}
          onOpenPortal={() => setActiveView('portal')}
        />
      ) : (
        <ClientPortal lang={lang} />
      )}

      <ConsultationModal
        open={consultOpen}
        lang={lang}
        selectedPackage={selectedPackage}
        onClose={() => setConsultOpen(false)}
      />

      <BackToTopButton lang={lang} />
    </div>
  );
}

export default App;
