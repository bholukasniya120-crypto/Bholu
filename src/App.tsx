import { useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { AiToolWorkspace } from './components/AiToolWorkspace';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { WorkspaceToolbar } from './components/WorkspaceToolbar';
import {
  isToolId,
  resolvePageFromLocation,
  type Language,
  type PageId,
} from './utils/aiPrompts';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => {
    if (typeof window === 'undefined') return 'home';
    return resolvePageFromLocation(window.location.search, window.location.hash);
  });

  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem('bizmate_lang');
    return saved === 'hi' ? 'hi' : 'en';
  });

  useEffect(() => {
    const handlePopState = () => {
      setActivePage(resolvePageFromLocation(window.location.search, window.location.hash));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === 'hi' ? 'hi' : 'en';
    try {
      window.localStorage.setItem('bizmate_lang', language);
    } catch {
      // Ignore storage errors
    }
  }, [language]);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    const url = new URL(window.location.href);
    url.searchParams.set('page', page);
    window.history.pushState({}, '', url.toString());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        activePage={activePage}
        language={language}
        onNavigate={handleNavigate}
        onLanguageChange={setLanguage}
      />

      <main className="flex-1">
        <WorkspaceToolbar
          activePage={activePage}
          language={language}
          onNavigate={handleNavigate}
          onLanguageChange={setLanguage}
        />

        {activePage === 'home' && (
          <HomePage language={language} onNavigate={handleNavigate} />
        )}

        {isToolId(activePage) && (
          <AiToolWorkspace toolId={activePage} language={language} />
        )}

        {activePage === 'about' && (
          <AboutPage language={language} onNavigate={handleNavigate} />
        )}

        {activePage === 'contact' && <ContactPage language={language} />}
      </main>

      <Footer
        language={language}
        onNavigate={handleNavigate}
        onLanguageChange={setLanguage}
      />
    </div>
  );
}
