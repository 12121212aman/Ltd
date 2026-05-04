import { Phone, MessageSquare } from "lucide-react";
import { BUSINESS_DETAILS } from "../constants";

export default function MobileBottomBar() {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-white/90 backdrop-blur-md p-2.5 rounded-full shadow-2xl border border-gray-200 md:hidden w-[90%] max-w-[400px]">
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={`tel:${BUSINESS_DETAILS.phoneRaw}`}
          className="flex items-center justify-center gap-2 bg-brand-orange text-white font-bold py-3.5 rounded-full shadow-lg shadow-orange-500/20 active:scale-95 transition-all text-sm leading-none"
        >
          <Phone size={18} /> Call Now
        </a>
        <a
          href={`https://wa.me/${BUSINESS_DETAILS.whatsapp.replace(/\D/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-brand-green text-white font-bold py-3.5 rounded-full shadow-lg shadow-green-500/20 active:scale-95 transition-all text-sm leading-none"
        >
          <MessageSquare size={18} /> WhatsApp
        </a>
      </div>
    </div>
  );
}
