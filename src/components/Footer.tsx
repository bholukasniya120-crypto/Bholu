import { NAV_ITEMS, UI_COPY } from '../data/bilingualContent';
import type { Language, PageId } from '../utils/aiPrompts';

interface FooterProps {
  language: Language;
  onNavigate: (page: PageId) => void;
  onLanguageChange: (lang: Language) => void;
}

export function Footer({ language, onNavigate, onLanguageChange }: FooterProps) {
  return (
    <footer className="bg-[#0B1F3A] text-slate-300 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          <div className="md:col-span-5 space-y-3">
            <div className="text-lg font-bold text-white">{UI_COPY.brandName}</div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {UI_COPY.tagline[language]} —{' '}
              {language === 'hi'
                ? 'छात्रों, शुरुआती लोगों और छोटे व्यापारियों के लिए ₹0 मुफ्त बिज़नेस असिस्टेंट।'
                : 'Free bilingual AI-powered toolkit for students, beginners, and small business owners.'}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onLanguageChange(language === 'en' ? 'hi' : 'en')}
                className="text-xs font-medium text-teal-300 hover:text-teal-200 underline underline-offset-4 cursor-pointer"
              >
                {language === 'en' ? 'Switch to हिन्दी (Hindi)' : 'Switch to English'}
              </button>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="text-xs font-semibold text-slate-400 mb-3">
              {language === 'hi' ? 'वेबसाइट पेज' : 'Website Pages'}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`?page=${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  className="text-sm text-slate-300 hover:text-white transition-colors py-1"
                >
                  {item.label[language]}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-400">
          <span>
            {UI_COPY.brandName} · {UI_COPY.tagline[language]}
          </span>
          <span>
            {language === 'hi'
              ? 'केवल मुफ्त टूल्स पर आधारित · कोई सशुल्क सदस्यता नहीं'
              : 'Built for ₹0 startup budgets · No paid subscriptions'}
          </span>
        </div>
      </div>
    </footer>
  );
}
