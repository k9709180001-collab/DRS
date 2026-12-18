import React, { useState } from 'react';
import { Phone, MessageCircle, Mail, MapPin, Send, Copy, Check } from 'lucide-react';
import { COMPANY_INFO, SERVICE_OPTIONS } from '../data';
import { buildProjectQuoteSummary, isValidEmail } from '../utils/sceneMath';

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${COMPANY_INFO.email}`;

export const ClosingCta: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState('');
  const [isError, setIsError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (): string | null => {
    if (!name.trim()) return 'Please enter your name.';
    if (!email.trim() && !phone.trim()) {
      return 'Please add your email address or phone number so we can reply.';
    }
    if (email.trim() && !isValidEmail(email)) {
      return 'Please check your email address (e.g. name@company.com).';
    }
    if (!message.trim()) return 'Please describe your requirements.';
    return null;
  };

  const getPlainText = () =>
    buildProjectQuoteSummary({
      fullName: name,
      email,
      phone,
      address,
      interestedIn: service || 'General marine enquiry',
      projectDetails: message
    });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    const validationError = validate();
    if (validationError) {
      setIsError(true);
      setStatus(validationError);
      return;
    }

    setSubmitting(true);
    setIsError(false);
    setStatus('Sending your message...');

    try {
      const payload: Record<string, string> = {
        _subject: `Website enquiry from ${name.trim()}`,
        _template: 'table',
        _captcha: 'false',
        Name: name.trim(),
        Email: email.trim() || 'Not given',
        Phone: phone.trim() || 'Not given',
        Address: address.trim() || 'Not given',
        'Interested in': service || 'Not given',
        Requirements: message.trim()
      };
      if (email.trim()) {
        payload.email = email.trim();
        payload._replyto = email.trim();
      }

      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });
      const json = (await res.json()) as { success?: boolean | string; message?: string };
      const accepted =
        res.ok &&
        (json.success === true || json.success === 'true') &&
        !/activ/i.test(String(json.message || ''));

      if (accepted) {
        setName('');
        setEmail('');
        setPhone('');
        setAddress('');
        setService('');
        setMessage('');
        setIsError(false);
        setStatus('Message sent. We will get back to you soon.');
      } else {
        setIsError(true);
        setStatus(
          `Could not send automatically. Copy your message and email ${COMPANY_INFO.email}, or message us on WhatsApp at ${COMPANY_INFO.phoneDisplay}.`
        );
      }
    } catch {
      setIsError(true);
      setStatus(
        `Could not send automatically. Copy your message and email ${COMPANY_INFO.email}, or message us on WhatsApp at ${COMPANY_INFO.phoneDisplay}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = async () => {
    const validationError = validate();
    if (validationError) {
      setIsError(true);
      setStatus(validationError);
      return;
    }
    try {
      await navigator.clipboard.writeText(getPlainText());
      setCopied(true);
      setIsError(false);
      setStatus(`Message copied. Paste it into an email to ${COMPANY_INFO.email}.`);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setIsError(true);
      setStatus(`Could not copy here. Please email ${COMPANY_INFO.email} directly.`);
    }
  };

  const inputClass =
    'w-full rounded-xl bg-[#031B33]/82 border border-[#38BDF8]/30 px-4 py-3 text-sm text-white placeholder:text-[#7DA8C8] focus:border-[#38BDF8] focus:bg-[#05294C] focus:outline-none transition-colors';

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-gradient-to-b from-[#010A18]/88 to-[#010814]/94 relative"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#7DD3FC] font-semibold">
                Get in touch
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.04] tracking-tight text-white">
                Tell us{' '}
                <span className="block text-[#FF7A1A]">what you need.</span>
              </h2>
              <p className="text-[#C8E2F6] text-base leading-relaxed">
                Share your vessel, survey or project requirements and we will get back to you.
              </p>
            </div>

            <ul className="space-y-4 text-sm sm:text-base text-[#D6ECFC]">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
                <a href={COMPANY_INFO.phoneHref} className="hover:text-[#FF8A3D] transition-colors font-semibold text-white">
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" />
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FF8A3D] transition-colors font-medium"
                >
                  Chat on WhatsApp
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
                <a
                  href={COMPANY_INFO.emailHref}
                  className="hover:text-[#FF8A3D] transition-colors break-all font-medium"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#FF8A3D] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs font-mono-tech uppercase tracking-wider text-[#7DD3FC] font-semibold">
                    Mumbai office
                  </span>
                  <span className="text-[#C2DDF2]">{COMPANY_INFO.mumbaiOffice}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs font-mono-tech uppercase tracking-wider text-[#7DD3FC] font-semibold">
                    Registered office
                  </span>
                  <span className="text-[#C2DDF2]">{COMPANY_INFO.registeredOffice}</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact Form */}
          <form
            noValidate
            onSubmit={handleSubmit}
            className="lg:col-span-7 glass-panel-heavy rounded-3xl p-6 sm:p-9 grid sm:grid-cols-2 gap-4"
          >
            <div>
              <label htmlFor="contact-name" className="block text-xs font-semibold text-[#BAE6FD] mb-1.5">
                Full name *
              </label>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rohan Sharma"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-semibold text-[#BAE6FD] mb-1.5">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#BAE6FD] mb-1.5">
                Phone number
              </label>
              <input
                id="contact-phone"
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 ..."
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="contact-address" className="block text-xs font-semibold text-[#BAE6FD] mb-1.5">
                Address
              </label>
              <input
                id="contact-address"
                type="text"
                autoComplete="street-address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="City, State"
                className={inputClass}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="contact-service" className="block text-xs font-semibold text-[#BAE6FD] mb-1.5">
                Interested in
              </label>
              <select
                id="contact-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className={inputClass}
              >
                <option value="" className="bg-[#031B33]">Pick a service</option>
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#031B33]">
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="contact-msg" className="block text-xs font-semibold text-[#BAE6FD] mb-1.5">
                Requirements *
              </label>
              <textarea
                id="contact-msg"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Vessel type, size, timeline..."
                className={`${inputClass} resize-y`}
              />
            </div>

            {/* Honeypot */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="contact-honey">Company website</label>
              <input
                id="contact-honey"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="w-px h-px p-0 border-0"
              />
            </div>

            <div className="sm:col-span-2 flex flex-col gap-3 pt-1">
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-full bg-[#F97316] hover:bg-[#EA580C] disabled:opacity-60 text-white font-semibold text-base inline-flex items-center justify-center gap-2 glow-orange flash-sweep transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Sending...' : 'Send message'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopy}
                className="self-center inline-flex items-center gap-1.5 text-sm text-[#7DD3FC] hover:text-white underline cursor-pointer transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-[#38BDF8]" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied!' : 'Copy message instead'}</span>
              </button>
            </div>

            {status && (
              <p
                role="status"
                aria-live="polite"
                className={`sm:col-span-2 text-center text-sm font-medium ${
                  isError ? 'text-[#FDBA74]' : 'text-[#7DD3FC]'
                }`}
              >
                {status}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
