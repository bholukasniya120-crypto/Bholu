import { NAV_ITEMS } from '../data/bilingualContent';
import type { Language, PageId } from '../utils/aiPrompts';

interface WorkspaceToolbarProps {
  activePage: PageId;
  language: Language;
  onNavigate: (page: PageId) => void;
  onLanguageChange: (lang: Language) => void;
}

export function WorkspaceToolbar({
  activePage,
  language,
  onNavigate,
  onLanguageChange,
}: WorkspaceToolbarProps) {
  return (
    <div className="bg-slate-100/90 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-3">
        {/* All 8 Pages Switcher */}
        <nav
          aria-label={language === 'hi' ? 'सभी 8 पेज' : 'All 8 Pages'}
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 flex-1 min-w-0"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-2.5 sm:px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 ${
                  isActive
                    ? 'bg-[#0B1F3A] text-white'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:text-[#0B1F3A]'
                }`}
              >
                <span className="sm:hidden">{item.shortLabel[language]}</span>
                <span className="hidden sm:inline">{item.label[language]}</span>
              </button>
            );
          })}
        </nav>

        {/* Bilingual Segmented Control */}
        <div
          role="group"
          aria-label={language === 'hi' ? 'भाषा बदलें' : 'Language Switcher'}
          className="inline-flex items-center p-0.5 bg-white border border-slate-200 rounded-lg shrink-0"
        >
          <button
            type="button"
            onClick={() => onLanguageChange('en')}
            aria-pressed={language === 'en'}
            aria-label="English"
            className={`px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[32px] cursor-pointer ${
              language === 'en'
                ? 'bg-teal-600 text-white'
                : 'text-slate-600 hover:text-[#0B1F3A]'
            }`}
          >
            <span className="sm:hidden">EN</span>
            <span className="hidden sm:inline">English</span>
          </button>
          <button
            type="button"
            onClick={() => onLanguageChange('hi')}
            aria-pressed={language === 'hi'}
            className={`px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[32px] cursor-pointer ${
              language === 'hi'
                ? 'bg-teal-600 text-white'
                : 'text-slate-600 hover:text-[#0B1F3A]'
            }`}
          >
            हिन्दी
          </button>
        </div>
      </div>
    </div>
  );
}
