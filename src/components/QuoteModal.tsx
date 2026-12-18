import React, { useEffect, useState } from 'react';
import { X, MessageCircle, Copy, Check } from 'lucide-react';
import { COMPANY_INFO, SERVICE_OPTIONS } from '../data';
import { buildProjectQuoteSummary } from '../utils/sceneMath';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [details, setDetails] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const summary = buildProjectQuoteSummary({
    fullName: name,
    email: '',
    phone,
    interestedIn: service,
    projectDetails: details
  });

  const waUrl = `https://wa.me/919867596573?text=${encodeURIComponent(
    `Hello DRS Marine Consultancy,\n\n${summary}`
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  const inputClass =
    'w-full rounded-xl bg-[#031B33]/85 border border-[#38BDF8]/30 px-3.5 py-2.5 text-sm text-white placeholder:text-[#7DA8C8] focus:border-[#38BDF8] focus:bg-[#05294C] focus:outline-none transition-colors';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Request a project quote"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#000914]/70 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-3xl glass-panel-heavy border border-[#38BDF8]/35 p-6 sm:p-8 shadow-2xl space-y-5"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-4">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#7DD3FC] font-semibold">
              Quick Enquiry
            </p>
            <h2 className="font-display font-extrabold text-2xl text-white mt-0.5">
              Start a Marine Project
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote modal"
            className="p-2 rounded-full border border-white/20 text-[#C2DDF2] hover:text-[#FF8A3D] hover:border-[#FF8A3D] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3.5">
          <div>
            <label htmlFor="quote-name" className="block text-xs font-semibold text-[#BAE6FD] mb-1">
              Your name
            </label>
            <input
              id="quote-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rohan Sharma"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="quote-phone" className="block text-xs font-semibold text-[#BAE6FD] mb-1">
              Phone / WhatsApp
            </label>
            <input
              id="quote-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 ..."
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="quote-service" className="block text-xs font-semibold text-[#BAE6FD] mb-1">
              Service needed
            </label>
            <select
              id="quote-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className={inputClass}
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className="bg-[#031B33]">
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="quote-details" className="block text-xs font-semibold text-[#BAE6FD] mb-1">
              Brief vessel / project requirements
            </label>
            <textarea
              id="quote-details"
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Vessel type, dimensions, timeline..."
              className={inputClass}
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#25D366] hover:bg-[#1FB857] text-white font-semibold text-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send via WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="px-5 py-3 rounded-full border border-[#38BDF8]/40 bg-white/8 text-white hover:bg-white/15 hover:border-[#38BDF8] text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-[#38BDF8]" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <p className="text-center text-xs text-[#9CC5E3]">
          Or email directly at{' '}
          <a href={COMPANY_INFO.emailHref} className="text-[#FF8A3D] font-medium hover:underline">
            {COMPANY_INFO.email}
          </a>
        </p>
      </div>
    </div>
  );
};
