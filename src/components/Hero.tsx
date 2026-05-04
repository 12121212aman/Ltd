import { motion } from "motion/react";
import { Phone, CheckCircle2, Star } from "lucide-react";
import { BUSINESS_DETAILS } from "../constants";

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1626353982422-3866d9f8c6eb?q=80&w=2000&auto=format&fit=crop"
          alt="Roofing background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/95 via-brand-navy/80 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 px-4 py-1.5 rounded-full mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse absolute inline-flex h-full w-full rounded-full opacity-75 bg-brand-green"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-green"></span>
              </span>
              <span className="text-brand-orange text-xs font-bold uppercase tracking-wider">Open 24/7 • Same-Day Rapid Inspection</span>
            </div>

            <h1 className="text-5xl md:text-7xl !text-white mb-8 leading-[1.05] font-extrabold tracking-tight">
              Stop Roof Leaks Fast – <span className="text-brand-orange leading-relaxed">Same-Day</span> Inspection
            </h1>
            
            <p className="text-white/70 text-lg md:text-xl mb-10 max-w-lg leading-relaxed">
              Don't let a small leak turn into a costly renovation. Calgary's most trusted roofing team for 10+ years.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 mb-12">
              <a href={`tel:${BUSINESS_DETAILS.phoneRaw}`} className="btn-primary btn-sleek !h-16 flex-1 text-lg group shadow-2xl">
                <span className="flex flex-col items-center sm:items-start">
                  <span className="flex items-center gap-2">Call Now <Phone size={18} className="group-hover:animate-bounce" /></span>
                  <span className="text-xs font-normal opacity-70 leading-none mt-0.5">{BUSINESS_DETAILS.phone}</span>
                </span>
              </a>
              <a href={`https://wa.me/${BUSINESS_DETAILS.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="btn-secondary btn-sleek !h-16 flex-1 text-lg shadow-2xl">
                WhatsApp Now
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {[
                { text: "500+ Roofs Repaired" },
                { text: "Fast Response" },
                { text: "Licensed & Insured" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-xl backdrop-blur-sm">
                  <span className="text-brand-green font-bold text-lg leading-none">✔</span>
                  <span className="text-white/80 font-semibold text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden md:block"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-brand-orange/20 blur-3xl rounded-full"></div>
              <img
                src="https://images.unsplash.com/photo-1632759162353-09983ed6457a?q=80&w=800&auto=format&fit=crop"
                alt="Professional Roofer"
                referrerPolicy="no-referrer"
                className="relative rounded-3xl shadow-2xl border-4 border-white/10"
              />
              {/* Trust Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-2xl shadow-xl flex items-center gap-4 max-w-[240px]">
                <div className="bg-brand-orange/10 p-3 rounded-xl">
                  <Star className="text-brand-orange fill-brand-orange" size={24} />
                </div>
                <div>
                  <div className="text-xl font-bold text-brand-navy">5.0 Rating</div>
                  <div className="text-xs text-gray-500">Based on 100+ local reviews</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
