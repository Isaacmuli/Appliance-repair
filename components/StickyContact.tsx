import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const StickyContact: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 p-3 md:hidden shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
      <div className="grid grid-cols-2 gap-3">
        <a 
          href={CONTACT_INFO.telUrl}
          className="flex items-center justify-center gap-2 bg-blue-600 text-white font-bold py-3 px-4 rounded-lg active:bg-blue-700 transition-colors"
        >
          <Phone size={20} />
          Call Now
        </a>
        <a 
          href={CONTACT_INFO.whatsappUrl}
          className="flex items-center justify-center gap-2 bg-green-500 text-white font-bold py-3 px-4 rounded-lg active:bg-green-600 transition-colors"
        >
          <MessageCircle size={20} />
          WhatsApp
        </a>
      </div>
    </div>
  );
};

export default StickyContact;