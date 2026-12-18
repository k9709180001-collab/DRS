import React from 'react';
import { MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={COMPANY_INFO.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with DRS Marine Consultancy on WhatsApp"
      className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1FB857] text-white flex items-center justify-center shadow-xl shadow-[#0284C7]/25 transition-transform hover:scale-110"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
};
