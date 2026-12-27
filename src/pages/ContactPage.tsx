import { useState } from 'react';
import { Mail } from 'lucide-react';
import { CONTACT_EMAIL } from '../lib/seo';

export function ContactPage() {
  const [subject, setSubject] = useState('Feedback on Fraction Calculator');
  const [message, setMessage] = useState('');

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject.trim() || 'Fraction Calculator inquiry'
  )}&body=${encodeURIComponent(message.trim())}`;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <header className="space-y-3 border-b border-[#E2E6EC] pb-7">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827]">
          Contact
        </h1>
        <p className="text-base leading-relaxed text-[#4B5563]">
          Have a question, found a math edge case, or want to suggest a guide topic? Send an email directly—there is no
          stored form database or automated marketing list.
        </p>
      </header>

      <div className="rounded-xl border border-[#E2E6EC] bg-white p-6 sm:p-7 space-y-5">
        <div className="flex items-start gap-3">
          <Mail className="mt-1 h-5 w-5 shrink-0 text-[#1E40AF]" aria-hidden="true" />
          <div className="space-y-1">
            <h2 className="font-display text-xl font-semibold text-[#111827]">Direct email</h2>
            <p className="text-sm text-[#4B5563]">
              Reach us anytime at{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-[#1E40AF] hover:underline break-all"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>
        </div>

        <div className="border-t border-[#E2E6EC] pt-5 space-y-4">
          <p className="text-xs font-medium text-[#6B7280]">
            Optional message builder (opens your default email app via mailto)
          </p>

          <div className="space-y-1.5">
            <label htmlFor="contact-subject" className="block text-sm font-medium text-[#111827]">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-md border border-[#CBD5E1] bg-[#F8F9FB] px-3 py-2 text-sm text-[#111827] focus:border-[#1E40AF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-message" className="block text-sm font-medium text-[#111827]">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your question, feedback, or bug report…"
              className="w-full rounded-md border border-[#CBD5E1] bg-[#F8F9FB] px-3 py-2 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#1E40AF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
            />
          </div>

          <a
            href={mailtoHref}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1E40AF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D358F] transition-colors"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Open Email Draft
          </a>
        </div>
      </div>
    </div>
  );
}
