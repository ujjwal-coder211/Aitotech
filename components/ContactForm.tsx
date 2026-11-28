'use client';

import { useEffect, useRef, useState, FormEvent } from 'react';
import { readAttribution } from '@/lib/attribution';
import { trackVisit } from '@/lib/visitor';
import { track } from '@/lib/analytics';
import { motion } from 'framer-motion';
import { contactPage } from '@/data/siteContent';
import { catalogue } from '@/data/services';

type FieldErrors = Partial<Record<'name' | 'email' | 'company' | 'message', string>>;
type FieldStatus = Partial<Record<'name' | 'email' | 'company' | 'message', 'valid' | 'invalid'>>;

export default function ContactForm() {
  const { form } = contactPage;

  /**
   * Service pages link here as /contact?service=<slug>, so the visitor does
   * not have to retype what they came for. Read after mount rather than with
   * useSearchParams: that would opt the whole page out of prerendering and
   * leave a Suspense skeleton where the form should be. Unknown slugs are
   * ignored rather than echoed back into the textarea.
   */
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('service');
    if (!slug) return;
    const requested = catalogue.find((s) => s.slug === slug);
    const el = messageRef.current;
    if (requested && el && !el.value) el.value = `I'm interested in ${requested.title}. `;
  }, []);

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [fieldStatus, setFieldStatus] = useState<FieldStatus>({});
  const [message, setMessage] = useState('');
  /**
   * Someone who starts typing and then leaves is a stronger signal than
   * someone who only read the page, so it is worth scoring — but only once
   * per visit, not on every keystroke.
   */
  const startedForm = useRef(false);
  const noteFormStart = () => {
    if (startedForm.current) return;
    startedForm.current = true;
    trackVisit('form_start');
  };

  const validate = (data: FormData): FieldErrors => {
    const e: FieldErrors = {};
    const name = (data.get('name') as string)?.trim() ?? '';
    const email = (data.get('email') as string)?.trim() ?? '';
    const company = (data.get('company') as string)?.trim() ?? '';
    const msg = (data.get('message') as string)?.trim() ?? '';

    if (name.length < 2) e.name = 'Name must be at least 2 characters.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Valid email required.';
    if (company.length > 150) e.company = 'Company name too long.';
    if (msg.length < 10) e.message = 'Message must be at least 10 characters.';
    if (msg.length > 2000) e.message = 'Message must be under 2000 characters.';

    return e;
  };

  const handleSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const formEl = ev.currentTarget;
    const data = new FormData(formEl);
    const validation = validate(data);

    setErrors(validation);
    const fs: FieldStatus = {};
    (['name', 'email', 'company', 'message'] as const).forEach((k) => {
      if (validation[k]) fs[k] = 'invalid';
      else if (data.get(k)) fs[k] = 'valid';
    });
    setFieldStatus(fs);

    if (Object.keys(validation).length > 0) return;

    setStatus('loading');
    setMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          company: data.get('company'),
          message: data.get('message'),
          website: data.get('website'),
          // Where this visitor came from, remembered since they arrived.
          // Without it every website lead reads as "website", which is true
          // and tells the owner nothing about what is worth doing again.
          ...readAttribution(),
        }),
      });

      const json = await res.json();

      if (res.ok && json.success) {
        track('lead_submit');
        setStatus('success');
        trackVisit('form_submit');
        setMessage(json.message ?? form.success);
        formEl.reset();
        setFieldStatus({});
      } else {
        track('lead_submit_failed', { reason: 'rejected' });
        setStatus('error');
        setMessage(json.error ?? 'Submission failed.');
      }
    } catch {
      track('lead_submit_failed', { reason: 'network' });
      setStatus('error');
      setMessage('Network error. Please try again.');
    }
  };

  const inputClass = (field: keyof FieldErrors) => {
    const base = 'ap-input';
    if (fieldStatus[field] === 'invalid') return `${base} border-red-500 focus:border-red-500 focus:ring-red-500/20`;
    if (fieldStatus[field] === 'valid') return `${base} border-ok/60`;
    return base;
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      onSubmit={handleSubmit}
      onFocusCapture={noteFormStart}
      className="ap-card space-y-5 p-6 sm:p-8"
      noValidate
    >
      {/* Honeypot — hidden from real users, bots fill it and get silently dropped */}
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden>
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="name" className="ap-label">
          {form.nameLabel} <span className="text-red-500">*</span>
        </label>
        <input id="name" name="name" required className={inputClass('name')} placeholder={form.placeholders.name} />
        {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="email" className="ap-label">
          {form.emailLabel} <span className="text-red-500">*</span>
        </label>
        <input id="email" name="email" type="email" required className={inputClass('email')} placeholder={form.placeholders.email} />
        {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="company" className="ap-label">
          {form.companyLabel}
        </label>
        <input id="company" name="company" className={inputClass('company')} placeholder={form.placeholders.company} />
        {errors.company && <p className="mt-1.5 text-xs text-red-600">{errors.company}</p>}
      </div>

      <div>
        <label htmlFor="message" className="ap-label">
          {form.messageLabel} <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          ref={messageRef}
          className={`${inputClass('message')} resize-y`}
          placeholder={form.placeholders.message}
        />
        {errors.message && <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>}
      </div>

      {status === 'success' && (
        <p className="ap-note border-ok/40 bg-ok-wash text-[#127d3a]" role="status">
          {message}
        </p>
      )}
      {status === 'error' && (
        <p className="ap-note border-red-300 bg-red-50 text-red-700" role="alert">
          {message}
        </p>
      )}

      <button type="submit" disabled={status === 'loading'} className="ap-btn ap-btn-pri w-full disabled:opacity-50">
        {status === 'loading' ? form.sending : form.submit}
      </button>
    </motion.form>
  );
}
