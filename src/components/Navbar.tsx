import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, UI_COPY } from '../data/bilingualContent';
import type { Language, PageId } from '../utils/aiPrompts';

interface NavbarProps {
  activePage: PageId;
  language: Language;
  onNavigate: (page: PageId) => void;
  onLanguageChange: (lang: Language) => void;
}

const TOP_NAV_IDS: PageId[] = [
  'home',
  'business-ideas',
  'marketing-assistant',
  'business-planner',
  'about',
];

export function Navbar({
  activePage,
  language,
  onNavigate,
  onLanguageChange,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="?page=home"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('home');
          }}
          className="text-lg font-bold tracking-tight text-[#0B1F3A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600"
        >
          {UI_COPY.brandName}
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label={language === 'hi' ? 'मुख्य नेविगेशन' : 'Primary Navigation'}
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          {TOP_NAV_IDS.map((id) => {
            const item = NAV_ITEMS.find((n) => n.id === id);
            if (!item) return null;
            const isActive = activePage === id;
            return (
              <a
                key={id}
                href={`?page=${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600 ${
                  isActive
                    ? 'border-teal-600 text-[#0B1F3A] font-semibold'
                    : 'border-transparent hover:text-[#0B1F3A] hover:border-slate-300'
                }`}
              >
                {item.shortLabel[language]}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect(activePage === 'home' ? 'business-ideas' : 'contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#132d52] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
          >
            {activePage === 'home'
              ? UI_COPY.getStarted[language]
              : language === 'hi'
                ? 'संपर्क करें'
                : 'Contact'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen
                ? language === 'hi'
                  ? 'मेनू बंद करें'
                  : 'Close navigation menu'
                : language === 'hi'
                  ? 'मेनू खोलें'
                  : 'Open navigation menu'
            }
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#0B1F3A] hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Android-friendly mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <span className="text-xs font-medium text-slate-500">
              {language === 'hi' ? 'भाषा चुनें' : 'Select Language'}
            </span>
            <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors min-h-[36px] cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('hi')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors min-h-[36px] cursor-pointer ${
                  language === 'hi'
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                हिन्दी
              </button>
            </div>
          </div>

          <nav
            aria-label={language === 'hi' ? 'मोबाइल नेविगेशन' : 'Mobile Navigation'}
            className="grid grid-cols-1 gap-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium min-h-[44px] transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-teal-50 text-teal-800 font-semibold border border-teal-200'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label[language]}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
