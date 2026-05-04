import { BUSINESS_DETAILS, SERVICES } from "../constants";
import { Facebook, Instagram, Linkedin, Twitter, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-brand-navy pt-20 pb-10 text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="bg-white p-1.5 rounded-lg">
                <svg className="w-8 h-8 text-brand-navy" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 3L4 9V21H20V9L12 3Z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl leading-none text-white">CONTERBURY</span>
                <span className="text-[10px] tracking-[0.2em] font-bold text-brand-orange">ROOFING LTD</span>
              </div>
            </div>
            <p className="text-white/60 mb-8 leading-relaxed">
              Providing premium roofing solutions to Calgary homeowners and business owners for over a decade. Quality you can trust, protection that lasts.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-brand-orange hover:text-white transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#home" className="hover:text-brand-orange transition-colors">Home</a></li>
              <li><a href="#why-us" className="hover:text-brand-orange transition-colors">About Us</a></li>
              <li><a href="#gallery" className="hover:text-brand-orange transition-colors">Project Gallery</a></li>
              <li><a href="#contact" className="hover:text-brand-orange transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-8">Services</h4>
            <ul className="space-y-4 text-white/60">
              {SERVICES.map(s => (
                <li key={s.id}><a href="#services" className="hover:text-brand-orange transition-colors">{s.title}</a></li>
              ))}
              <li><a href="#services" className="hover:text-brand-orange transition-colors">Eavestrough & Gutters</a></li>
              <li><a href="#services" className="hover:text-brand-orange transition-colors">Siding Installation</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-lg font-bold mb-8">Contact Information</h4>
            <ul className="space-y-6 text-white/60">
              <li className="flex gap-4">
                <div className="text-brand-orange">📍</div>
                <span>{BUSINESS_DETAILS.address}</span>
              </li>
              <li className="flex gap-4">
                <div className="text-brand-orange">📞</div>
                <a href={`tel:${BUSINESS_DETAILS.phoneRaw}`} className="hover:text-white transition-colors">{BUSINESS_DETAILS.phone}</a>
              </li>
              <li className="flex gap-4">
                <div className="text-brand-orange">✉️</div>
                <a href={`mailto:${BUSINESS_DETAILS.email}`} className="hover:text-white transition-colors">{BUSINESS_DETAILS.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Conterbury Roofing Ltd. All Rights Reserved. Designed by Premium Web Solutions.
          </p>
          <button
            onClick={scrollToTop}
            className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-brand-orange transition-all"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
}
