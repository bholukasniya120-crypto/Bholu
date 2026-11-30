import { useState } from 'react';
import { Users } from 'lucide-react';
import { UI_COPY } from '../data/bilingualContent';
import type { Language, PageId } from '../utils/aiPrompts';

interface AboutPageProps {
  language: Language;
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ language, onNavigate }: AboutPageProps) {
  const [imgError, setImgError] = useState(false);
  const { about } = UI_COPY;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-14">
      {/* Intro & Image Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
          <div className="text-xs font-medium text-teal-700">
            {UI_COPY.brandName} · {UI_COPY.tagline[language]}
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] [text-wrap:balance]">
            {about.title[language]}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">{about.lead[language]}</p>

          <div className="pt-2 space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-[#0B1F3A]">
                {about.missionHeading[language]}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mt-1">
                {about.missionBody[language]}
              </p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-[#0B1F3A]">
                {about.honestyHeading[language]}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mt-1">
                {about.honestyBody[language]}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 flex">
          <div className="w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[260px]">
            {!imgError ? (
              <img
                src="/src/assets/images/about_founders_collab_1796022465114.jpg"
                alt={
                  language === 'hi'
                    ? 'छात्र और युवा उद्यमी बिज़नेस प्लान पर काम करते हुए'
                    : 'Students and entrepreneurs collaborating on a startup plan'
                }
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover min-h-[260px]"
              />
            ) : (
              <div className="w-full h-full min-h-[260px] p-8 flex flex-col justify-center bg-[#0B1F3A] text-white">
                <Users className="w-8 h-8 text-teal-300 mb-3" />
                <p className="font-semibold text-lg">{UI_COPY.brandName}</p>
                <p className="text-sm text-slate-300 mt-1">{about.lead[language]}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Free Publishing Guide */}
      <section className="space-y-6 pt-6 border-t border-slate-200">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-2xl font-bold text-[#0B1F3A]">
            {about.publishHeading[language]}
          </h2>
          <p className="text-sm text-slate-600">
            {language === 'hi'
              ? 'अपने एंड्रॉइड फोन से ₹0 खर्च में वेबसाइट पब्लिश करने के 3 आसान तरीके:'
              : 'Three practical ₹0 ways to publish this project using your Android phone:'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {about.publishSteps.map((step) => (
            <div
              key={step.title.en}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-2"
            >
              <h3 className="text-base font-bold text-[#0B1F3A]">{step.title[language]}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{step.detail[language]}</p>
            </div>
          ))}
        </div>

        <div className="pt-2 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('business-ideas')}
            className="px-5 py-3 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors min-h-[44px] cursor-pointer"
          >
            {UI_COPY.getStarted[language]}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-5 py-3 text-sm font-semibold text-[#0B1F3A] bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors min-h-[44px] cursor-pointer"
          >
            {language === 'hi' ? 'सुझाव भेजें' : 'Contact & Feedback'}
          </button>
        </div>
      </section>
    </div>
  );
}
