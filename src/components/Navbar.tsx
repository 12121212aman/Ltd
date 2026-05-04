import { motion } from "motion/react";
import { Phone, MessageSquare, Menu, X, Clock } from "lucide-react";
import { useState, useEffect } from "react";
import { BUSINESS_DETAILS } from "../constants";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#gallery" },
    { name: "About", href: "#why-us" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "glass-nav py-3" : "bg-transparent py-5"}`}>
      {/* Top Utility Bar for 24/7 Announcement */}
      {!isScrolled && (
        <div className="absolute -top-10 left-0 right-0 bg-brand-orange py-2 hidden md:block">
          <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-white text-[10px] font-bold uppercase tracking-widest">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5"><Clock size={12} /> Open 24/7 for Emergencies</span>
              <span className="flex items-center gap-1.5">📍 Serving All Calgary Areas</span>
            </div>
            <div className="flex items-center gap-4">
              <a href={`tel:${BUSINESS_DETAILS.phoneRaw}`} className="hover:opacity-80 transition-opacity">Call Now: {BUSINESS_DETAILS.phone}</a>
            </div>
          </div>
        </div>
      )}
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-2">
          <div className="bg-brand-navy p-1.5 rounded-lg">
            <svg className="w-8 h-8 text-brand-orange" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 3L4 9V21H20V9L12 3Z" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className={`font-display font-bold text-xl leading-none ${isScrolled ? "text-brand-navy" : "text-brand-navy md:text-white"}`}>CONTERBURY <span className="text-brand-orange">ROOFING</span></span>
            <span className={`text-[10px] tracking-[0.2em] font-bold ${isScrolled ? "text-brand-orange" : "text-brand-orange/80"}`}>LTD • CALGARY</span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, idx) => (
            <a
              key={link.name}
              href={link.href}
              className={`font-semibold transition-colors hover:text-brand-orange ${isScrolled ? "text-brand-navy/70" : "text-white/80"} ${idx === 0 ? "text-brand-orange font-bold" : ""}`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="btn-primary btn-sleek !py-2.5 !px-6 text-sm"
            id="nav-quote-btn"
          >
            Get Free Quote
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className={`md:hidden p-2 rounded-lg transition-colors ${isScrolled ? "text-brand-navy" : "text-brand-navy bg-white shadow-lg"}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-white shadow-2xl p-8 md:hidden flex flex-col gap-4 border-t border-gray-100"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg font-bold text-brand-navy py-3 border-b border-gray-50 flex items-center justify-between"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="grid grid-cols-2 gap-4 mt-4">
            <a href={`tel:${BUSINESS_DETAILS.phoneRaw}`} className="btn-secondary btn-sleek !py-4 shadow-lg">
              <Phone size={18} /> Call
            </a>
            <a href="#contact" className="btn-primary btn-sleek !py-4 shadow-lg" onClick={() => setIsOpen(false)}>
              Quote
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
