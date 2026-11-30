import { useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { UI_COPY } from '../data/bilingualContent';
import { validateFeedbackForm, type Language } from '../utils/aiPrompts';

interface ContactPageProps {
  language: Language;
}

interface FeedbackItem {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  submittedAt: string;
}

export function ContactPage({ language }: ContactPageProps) {
  const { contact } = UI_COPY;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(contact.topics[0].value);
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [recentSubmissions, setRecentSubmissions] = useState<FeedbackItem[]>([]);

  const clearError = (key: string) => {
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg(null);
    setSubmitError(null);

    const errors = validateFeedbackForm({ name, email, topic, message });
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, topic, message }),
      });
      const data = await response.json();
      if (!response.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setSubmitError(data.error || 'Could not save feedback.');
        return;
      }

      setRecentSubmissions((prev) => [data.submission, ...prev]);
      setSuccessMsg(contact.successBanner[language]);
      setName('');
      setEmail('');
      setMessage('');
      setFieldErrors({});
    } catch {
      setSubmitError(
        language === 'hi'
          ? 'नेटवर्क त्रुटि। कृपया पुनः प्रयास करें।'
          : 'Network error. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-10">
      <div className="max-w-2xl space-y-2 border-b border-slate-200 pb-6">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
          {contact.title[language]}
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">{contact.lead[language]}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          {successMsg && (
            <div
              role="status"
              className="p-4 rounded-lg bg-teal-50 border border-teal-200 text-teal-900 flex items-center gap-2.5 text-sm font-medium"
            >
              <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {submitError && (
            <div
              role="alert"
              className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-900 flex items-center gap-2.5 text-sm font-medium"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{submitError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="block text-sm font-semibold text-[#0B1F3A]">
                  {contact.nameLabel[language]}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    clearError('name');
                  }}
                  placeholder={contact.namePlaceholder[language]}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600 min-h-[44px]"
                />
                {fieldErrors.name && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {UI_COPY.validationErrors[fieldErrors.name]?.[language]}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="block text-sm font-semibold text-[#0B1F3A]">
                  {contact.emailLabel[language]}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearError('email');
                  }}
                  placeholder={contact.emailPlaceholder[language]}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600 min-h-[44px]"
                />
                {fieldErrors.email && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {UI_COPY.validationErrors[fieldErrors.email]?.[language]}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-topic" className="block text-sm font-semibold text-[#0B1F3A]">
                {contact.topicLabel[language]}
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => {
                  setTopic(e.target.value);
                  clearError('topic');
                }}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600 min-h-[44px]"
              >
                {contact.topics.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label[language]}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="block text-sm font-semibold text-[#0B1F3A]">
                {contact.messageLabel[language]}
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  clearError('message');
                }}
                placeholder={contact.messagePlaceholder[language]}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600"
              />
              {fieldErrors.message && (
                <p role="alert" className="text-xs font-medium text-red-700">
                  {UI_COPY.validationErrors[fieldErrors.message]?.[language]}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#132d52] disabled:opacity-60 rounded-lg transition-colors min-h-[46px] cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{contact.submittingBtn[language]}</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>{contact.submitBtn[language]}</span>
                </>
              )}
            </button>
          </form>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
            <h2 className="text-base font-bold text-[#0B1F3A]">
              {contact.honestNoticeTitle[language]}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {contact.honestNoticeBody[language]}
            </p>
          </div>

          {recentSubmissions.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h2 className="text-base font-bold text-[#0B1F3A]">
                {contact.recentHeading[language]}
              </h2>
              <div className="space-y-3">
                {recentSubmissions.map((item) => {
                  const localizedTopic =
                    contact.topics.find((t) => t.value === item.topic)?.label[language] ?? item.topic;
                  return (
                    <div key={item.id} className="pb-3 border-b border-slate-100 last:border-b-0 last:pb-0">
                      <div className="text-xs font-medium text-teal-700">
                        {localizedTopic} · {item.name}
                      </div>
                      <p className="text-sm text-slate-700 mt-1">{item.message}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
