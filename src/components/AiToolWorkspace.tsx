import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  Compass,
  Copy,
  Download,
  Loader2,
  Send,
} from 'lucide-react';
import { SUPPORT_TEMPLATES, TOOL_CONFIGS, UI_COPY } from '../data/bilingualContent';
import {
  formatResultAsText,
  validateToolInputs,
  type AiStructuredResult,
  type Language,
  type ToolId,
} from '../utils/aiPrompts';

interface AiToolWorkspaceProps {
  toolId: ToolId;
  language: Language;
}

function getInitialInputs(toolId: ToolId): Record<string, string> {
  const cfg = TOOL_CONFIGS[toolId];
  const initial: Record<string, string> = {};
  for (const field of cfg.fields) {
    if (field.type === 'select' && field.options && field.options.length > 0) {
      initial[field.key] = field.options[0].value;
    } else {
      initial[field.key] = '';
    }
  }
  return initial;
}

export function AiToolWorkspace({ toolId, language }: AiToolWorkspaceProps) {
  const config = TOOL_CONFIGS[toolId];
  const [inputs, setInputs] = useState<Record<string, string>>(() => getInitialInputs(toolId));
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [result, setResult] = useState<AiStructuredResult | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [plannerImgError, setPlannerImgError] = useState(false);

  // Reset workspace state cleanly when switching between the 5 tools
  useEffect(() => {
    setInputs(getInitialInputs(toolId));
    setFieldErrors({});
    setApiError(null);
    setResult(null);
    setCopiedId(null);
  }, [toolId]);

  const handleFieldChange = (key: string, value: string) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const applySample = (values: Record<string, string>) => {
    setInputs((prev) => ({ ...prev, ...values }));
    setFieldErrors({});
    setApiError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateToolInputs(toolId, inputs);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setLoading(true);
    setApiError(null);

    try {
      const response = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tool: toolId,
          language,
          inputs,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setApiError(
          data.error ||
            (language === 'hi'
              ? 'AI सेवा से उत्तर प्राप्त नहीं हो सका।'
              : 'Unable to generate a response right now.')
        );
        return;
      }

      setResult(data.result);
    } catch {
      setApiError(
        language === 'hi'
          ? 'नेटवर्क त्रुटि। कृपया अपना इंटरनेट कनेक्शन जांचें और पुनः प्रयास करें।'
          : 'Network error. Please check your connection and try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2000);
    } catch {
      // Clipboard blocked in restricted context; ignore silently
    }
  };

  const handleDownloadTxt = () => {
    if (!result) return;
    const content = formatResultAsText(result);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `bizmate-${toolId}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-12">
      {/* Page Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-slate-200 pb-8">
        <div className="lg:col-span-8 space-y-3">
          <div className="text-xs font-medium text-teal-700 flex items-center gap-2">
            <span>{config.number}.</span>
            <span>{config.subtitle[language]}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] [text-wrap:balance]">
            {config.title[language]}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
            {config.description[language]}
          </p>
        </div>

        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5">
          <h2 className="text-xs font-semibold text-slate-500 mb-3">
            {language === 'hi' ? 'मुख्य उपयोग' : 'What you can generate'}
          </h2>
          <ul className="space-y-2 text-sm text-slate-700">
            {config.highlights[language].map((item) => (
              <li key={item} className="leading-snug">
                · {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Interactive Split Workspace */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Form Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-20 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-slate-500 block">
              {UI_COPY.trySample[language]}
            </span>
            <div className="flex flex-wrap gap-2">
              {config.samples.map((sample) => (
                <button
                  key={sample.label.en}
                  type="button"
                  onClick={() => applySample(sample.values)}
                  className="px-3 py-1.5 text-xs font-medium bg-slate-100 hover:bg-teal-50 text-[#0B1F3A] hover:text-teal-800 border border-slate-200 rounded-lg transition-colors whitespace-nowrap min-h-[36px] cursor-pointer"
                >
                  {sample.label[language]}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {config.fields.map((field) => {
              const errorCode = fieldErrors[field.key];
              const errorMsg = errorCode ? UI_COPY.validationErrors[errorCode]?.[language] : null;
              const inputId = `field-${toolId}-${field.key}`;

              return (
                <div key={field.key} className="space-y-1.5">
                  <label
                    htmlFor={inputId}
                    className="block text-sm font-semibold text-[#0B1F3A]"
                  >
                    {field.label[language]}
                  </label>

                  {field.type === 'select' && field.options ? (
                    <select
                      id={inputId}
                      value={inputs[field.key] ?? ''}
                      onChange={(e) => handleFieldChange(field.key, e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600 min-h-[44px]"
                    >
                      {field.options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label[language]}
                        </option>
                      ))}
                    </select>
                  ) : field.type === 'textarea' ? (
                    <textarea
                      id={inputId}
                      rows={4}
                      value={inputs[field.key] ?? ''}
                      onChange={(e) => handleFieldChange(field.key, e.target.value)}
                      placeholder={field.placeholder[language]}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600"
                    />
                  ) : (
                    <input
                      id={inputId}
                      type="text"
                      value={inputs[field.key] ?? ''}
                      onChange={(e) => handleFieldChange(field.key, e.target.value)}
                      placeholder={field.placeholder[language]}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600 min-h-[44px]"
                    />
                  )}

                  {errorMsg && (
                    <p role="alert" className="text-xs font-medium text-red-700">
                      {errorMsg}
                    </p>
                  )}
                </div>
              );
            })}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#132d52] disabled:opacity-60 rounded-lg transition-colors min-h-[46px] cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{UI_COPY.generating[language]}</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>{config.ctaLabel[language]}</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Output Result Column */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 min-h-[360px] flex flex-col justify-between">
          {loading && (
            <div className="space-y-4 animate-pulse" aria-live="polite">
              <div className="h-6 bg-slate-200 rounded w-2/3" />
              <div className="h-4 bg-slate-100 rounded w-full" />
              <div className="h-4 bg-slate-100 rounded w-5/6" />
              <div className="pt-4 space-y-3">
                <div className="h-24 bg-slate-100 rounded-lg" />
                <div className="h-24 bg-slate-100 rounded-lg" />
              </div>
            </div>
          )}

          {!loading && apiError && (
            <div
              role="alert"
              className="p-5 rounded-xl bg-red-50 border border-red-200 text-red-900 space-y-2"
            >
              <div className="flex items-center gap-2 font-semibold text-sm">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>
                  {language === 'hi' ? 'अनुरोध पूरा नहीं हो सका' : 'Could not complete AI request'}
                </span>
              </div>
              <p className="text-sm text-red-800 leading-relaxed">{apiError}</p>
            </div>
          )}

          {!loading && !apiError && !result && (
            <div className="my-auto text-center max-w-md mx-auto py-10 space-y-3">
              <h3 className="text-lg font-semibold text-[#0B1F3A]">
                {UI_COPY.emptyResultTitle[language]}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {UI_COPY.emptyResultDesc[language]}
              </p>
            </div>
          )}

          {!loading && !apiError && result && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-4 border-b border-slate-200">
                <div className="space-y-1.5">
                  <h2 className="text-xl font-bold text-[#0B1F3A]">{result.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{result.summary}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(formatResultAsText(result), 'main-result')}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0B1F3A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors min-h-[38px] whitespace-nowrap cursor-pointer"
                  >
                    {copiedId === 'main-result' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-teal-700" />
                        <span>{UI_COPY.copiedText[language]}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{UI_COPY.copyText[language]}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadTxt}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors min-h-[38px] whitespace-nowrap cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{UI_COPY.downloadTxt[language]}</span>
                  </button>
                </div>
              </div>

              <div className="space-y-5">
                {result.sections.map((section) => (
                  <div key={section.heading} className="space-y-2">
                    <h3 className="text-base font-semibold text-[#0B1F3A]">{section.heading}</h3>
                    <ul className="space-y-1.5 text-sm text-slate-700 leading-relaxed">
                      {section.items.map((item, i) => (
                        <li key={`${section.heading}-${i}`} className="pl-3">
                          · {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {result.nextSteps && result.nextSteps.length > 0 && (
                <div className="pt-4 border-t border-slate-200 space-y-2">
                  <h3 className="text-sm font-semibold text-teal-800">
                    {UI_COPY.nextStepsHeading[language]}
                  </h3>
                  <ol className="space-y-1.5 text-sm text-slate-700">
                    {result.nextSteps.map((step, idx) => (
                      <li key={idx} className="tabular-nums">
                        {idx + 1}. {step}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Extra domain-specific section: Customer Support Templates Library */}
      {toolId === 'customer-support' && (
        <section className="space-y-5 pt-4 border-t border-slate-200">
          <div>
            <h2 className="text-xl font-bold text-[#0B1F3A]">
              {language === 'hi'
                ? 'तैयार कस्टमर सपोर्ट टेम्पलेट्स (सीधे कॉपी करें)'
                : 'Ready-to-Use Support Templates (Copy Anytime)'}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {language === 'hi'
                ? 'ब्रैकेट [ ] में अपना विवरण बदलें और तुरंत ग्राहक को भेजें।'
                : 'Replace the bracketed details and send directly on WhatsApp or email.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SUPPORT_TEMPLATES.map((tpl) => (
              <article
                key={tpl.id}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="text-xs font-medium text-teal-700">{tpl.category[language]}</div>
                  <h3 className="text-base font-semibold text-[#0B1F3A]">{tpl.title[language]}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{tpl.body[language]}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(tpl.body[language], tpl.id)}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0B1F3A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors min-h-[38px] cursor-pointer self-start"
                >
                  {copiedId === tpl.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-teal-700" />
                      <span>{UI_COPY.copiedText[language]}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{UI_COPY.copyText[language]}</span>
                    </>
                  )}
                </button>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Extra domain-specific section: Business Planner visual guide */}
      {toolId === 'business-planner' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-4 border-t border-slate-200">
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[220px]">
              {!plannerImgError ? (
                <img
                  src="/src/assets/images/planner_strategy_desk_1796022464609.jpg"
                  alt={
                    language === 'hi'
                      ? 'बिज़नेस प्लानिंग नोटबुक और वित्तीय रूपरेखा'
                      : 'Business planning notebook and financial layout overview'
                  }
                  referrerPolicy="no-referrer"
                  onError={() => setPlannerImgError(true)}
                  className="w-full h-full object-cover min-h-[220px]"
                />
              ) : (
                <div className="w-full h-full min-h-[220px] p-8 flex flex-col justify-center bg-[#0B1F3A] text-white">
                  <Compass className="w-8 h-8 text-teal-300 mb-3" />
                  <p className="font-semibold">{TOOL_CONFIGS['business-planner'].title[language]}</p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-center space-y-4">
            <h2 className="text-xl font-bold text-[#0B1F3A]">
              {language === 'hi'
                ? 'स्मार्ट बिज़नेस प्लान के 4 आवश्यक स्तंभ'
                : 'Four Pillars of a Lean Starter Plan'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <div className="font-semibold text-[#0B1F3A]">
                  {language === 'hi' ? '01. स्पष्ट समस्या' : '01. Clear Customer Need'}
                </div>
                <p className="text-slate-600 mt-1">
                  {language === 'hi'
                    ? 'यह तय करें कि आपका उत्पाद या सेवा किस समस्या को हल करती है।'
                    : 'Define the everyday problem your product or service solves.'}
                </p>
              </div>
              <div>
                <div className="font-semibold text-[#0B1F3A]">
                  {language === 'hi' ? '02. लक्षित ग्राहक' : '02. Target Audience'}
                </div>
                <p className="text-slate-600 mt-1">
                  {language === 'hi'
                    ? 'पहले 20 ग्राहकों की पहचान करें जो तुरंत खरीद सकते हैं।'
                    : 'Identify the first 20 local or online buyers most likely to pay.'}
                </p>
              </div>
              <div>
                <div className="font-semibold text-[#0B1F3A]">
                  {language === 'hi' ? '03. ₹ बजट नियंत्रण' : '03. ₹ Budget Discipline'}
                </div>
                <p className="text-slate-600 mt-1">
                  {language === 'hi'
                    ? 'फिक्स्ड खर्च कम रखें और पहले प्री-ऑर्डर या टेस्ट सेल से शुरुआत करें।'
                    : 'Keep fixed costs near ₹0 and validate demand before buying stock.'}
                </p>
              </div>
              <div>
                <div className="font-semibold text-[#0B1F3A]">
                  {language === 'hi' ? '04. मुफ्त मार्केटिंग' : '04. Zero-Cost Marketing'}
                </div>
                <p className="text-slate-600 mt-1">
                  {language === 'hi'
                    ? 'व्हाट्सऐप, इंस्टाग्राम रील्स और गूगल बिज़नेस प्रोफाइल का उपयोग करें।'
                    : 'Use WhatsApp Business, short video reels, and local referrals first.'}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
