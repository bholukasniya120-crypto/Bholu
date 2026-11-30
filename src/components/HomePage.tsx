import { useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Compass,
  Lightbulb,
  Megaphone,
  MessageSquareText,
  PackageCheck,
} from 'lucide-react';
import { TOOL_CONFIGS, UI_COPY } from '../data/bilingualContent';
import { TOOL_IDS, type Language, type PageId, type ToolId } from '../utils/aiPrompts';

interface HomePageProps {
  language: Language;
  onNavigate: (page: PageId) => void;
}

const TOOL_ICONS: Record<ToolId, typeof Lightbulb> = {
  'business-ideas': Lightbulb,
  'marketing-assistant': Megaphone,
  'customer-support': MessageSquareText,
  'product-description': PackageCheck,
  'business-planner': Compass,
};

export function HomePage({ language, onNavigate }: HomePageProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <div className="space-y-16 sm:space-y-20 pb-16">
      {/* 1. Hero Proposition Section */}
      <section className="bg-[#0B1F3A] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="text-xs font-medium tracking-wide text-teal-300 flex flex-wrap items-center gap-2">
                <span>{UI_COPY.tagline[language]}</span>
                <span aria-hidden="true">·</span>
                <span>{language === 'hi' ? '₹0 मुफ्त वेब ऐप' : '₹0 Free Web Toolkit'}</span>
                <span aria-hidden="true">·</span>
                <span>{language === 'hi' ? 'हिन्दी और अंग्रेज़ी' : 'Hindi & English'}</span>
              </div>

              <h1 className="text-[clamp(2rem,4vw,3.35rem)] font-bold leading-[1.12] tracking-tight text-white [text-wrap:balance]">
                {UI_COPY.heroTitle[language]}
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                {UI_COPY.heroDescription[language]}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('business-ideas')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
                >
                  <span>{UI_COPY.getStarted[language]}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('business-planner')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-slate-100 border border-slate-500/70 hover:border-teal-400 hover:text-white rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
                >
                  <span>{UI_COPY.explorePlanner[language]}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex">
              <div className="w-full rounded-xl overflow-hidden border border-slate-700/80 bg-[#132d52] min-h-[240px]">
                {!heroImgError ? (
                  <img
                    src="/src/assets/images/hero_bizmate_workspace_1796022464535.jpg"
                    alt={
                      language === 'hi'
                        ? 'BizMate AI स्मार्टफोन और लैपटॉप बिज़नेस प्लानिंग कार्यक्षेत्र'
                        : 'BizMate AI smartphone and laptop business planning workspace'
                    }
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover min-h-[240px]"
                  />
                ) : (
                  <div className="w-full h-full min-h-[240px] p-8 flex flex-col justify-center items-start bg-gradient-to-br from-[#0B1F3A] to-teal-900">
                    <Briefcase className="w-10 h-10 text-teal-300 mb-3" />
                    <p className="text-lg font-semibold text-white">{UI_COPY.brandName}</p>
                    <p className="text-sm text-slate-200 mt-1">{UI_COPY.tagline[language]}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who BizMate AI Helps (Full-width 4-column audience row) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A]">
            {UI_COPY.audienceSectionTitle[language]}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {UI_COPY.audiences.map((aud, idx) => (
            <div
              key={aud.title.en}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-mono font-semibold text-teal-700 tabular-nums mb-2">
                  0{idx + 1}.
                </div>
                <h3 className="text-lg font-semibold text-[#0B1F3A] mb-2">
                  {aud.title[language]}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{aud.desc[language]}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Five Interactive AI Workspaces (Asymmetric Bento Grid) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-10 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A]">
            {UI_COPY.toolsSectionTitle[language]}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            {UI_COPY.toolsSectionSubtitle[language]}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {TOOL_IDS.map((toolId, index) => {
            const config = TOOL_CONFIGS[toolId];
            const Icon = TOOL_ICONS[toolId];
            const spanClass = index < 2 ? 'md:col-span-3' : 'md:col-span-2';
            return (
              <article
                key={toolId}
                className={`${spanClass} bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-teal-600/60 transition-colors`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="text-xs font-medium text-slate-500">
                      {config.number}. {config.subtitle[language]}
                    </span>
                    <div className="w-9 h-9 rounded-lg bg-slate-100 text-[#0B1F3A] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-[#0B1F3A] mb-2">
                    {config.title[language]}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {config.description[language]}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onNavigate(toolId)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800 transition-colors cursor-pointer min-h-[40px]"
                  >
                    <span>{UI_COPY.openTool[language]}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. Free Publishing & Transparency Callout */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="text-xs font-medium text-teal-700">
              {language === 'hi'
                ? '₹0 लागत · मोबाइल-फ्रेंडली · मुफ्त पब्लिशिंग गाइड'
                : '₹0 Cost · Mobile-Friendly · Free Publishing Guide'}
            </div>
            <h2 className="text-2xl font-bold text-[#0B1F3A]">
              {language === 'hi'
                ? 'अपनी वेबसाइट को मुफ्त में लाइव कैसे करें?'
                : 'Ready to launch your BizMate AI site for ₹0?'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {language === 'hi'
                ? 'हमारा परिचय (About Us) पेज देखें जहाँ आप अपने Android फोन से इस वेबसाइट को मुफ्त में पब्लिश करने या Canva के फ्री टेम्पलेट से जोड़ने की पूरी प्रक्रिया पढ़ सकते हैं।'
                : 'Visit the About Us page for a clear step-by-step guide on publishing this app for free from your Android phone, plus how to pair it with Canva’s free website tier.'}
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="px-5 py-3 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#132d52] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
            >
              {language === 'hi' ? 'पब्लिशिंग गाइड देखें' : 'Read Free Guide'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-5 py-3 text-sm font-semibold text-[#0B1F3A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
            >
              {language === 'hi' ? 'सुझाव दें' : 'Send Feedback'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
