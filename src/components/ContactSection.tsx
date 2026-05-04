import React from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { BUSINESS_DETAILS } from "../constants";

export default function ContactSection() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd handle form submission here
    alert("Thank you! Your quote request has been received. Our team will contact you shortly.");
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info Side */}
          <div>
            <h2 className="text-brand-orange text-sm font-bold uppercase tracking-widest mb-3 text-left">Connect With Us</h2>
            <h2 className="text-3xl md:text-5xl mb-8 text-left">Get a Free Inspection & Quote Today</h2>
            <p className="text-lg text-gray-500 mb-12">
              Have a leak? Need a full roof replacement? Our team is standing by to provide expert advice and a transparent quote. No pressure, just professional service.
            </p>

            <div className="space-y-8">
              {[
                { icon: <MapPin className="text-brand-orange" />, title: "Visit Our Office", detail: BUSINESS_DETAILS.address },
                { icon: <Phone className="text-brand-orange" />, title: "Call Us 24/7 Emergency", detail: BUSINESS_DETAILS.phone },
                { icon: <Mail className="text-brand-orange" />, title: "Email Us", detail: BUSINESS_DETAILS.email },
                { icon: <Clock className="text-brand-orange" />, title: "Open 24/7 for Repairs", detail: "Serving Calgary & Surroundings" },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6 items-start group">
                  <div className="bg-brand-gray-light p-4 rounded-2xl group-hover:bg-brand-orange/10 transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <div className="font-bold text-brand-navy mb-1">{item.title}</div>
                    <div className="text-gray-500">{item.detail}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Simple Map Placeholder */}
            <div className="mt-12 rounded-[2.5rem] overflow-hidden h-72 border-8 border-brand-slate shadow-inner group relative">
              <iframe
                title="Office Location"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2509.3039785590924!2d-114.02837492348585!3d51.0211!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5371708c9c7e0000%3A0x1234567890abcdef!2s3810%2016%20St%20SE%2C%20Calgary%2C%20AB%20T2G%203R7%2C%20Canada!5e0!3m2!1sen!2sca!4v1714838400000!5m2!1sen!2sca"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale hover:grayscale-0 transition-all duration-700"
              ></iframe>
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg font-bold text-xs text-brand-navy border border-gray-100 hidden md:flex items-center gap-2">
                <MapPin size={14} className="text-brand-orange" />
                Calgary SE Headquarters
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="relative">
            <div className="absolute -inset-4 bg-brand-orange/10 blur-3xl rounded-full"></div>
            <div className="card-sleek relative p-8 md:p-12 shadow-2xl">
              <h3 className="text-2xl font-bold text-brand-navy mb-2">Get Your Free Inspection</h3>
              <p className="text-gray-500 text-sm mb-10">Fill the form below and our team will contact you within 30 minutes.</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 ml-1">Full Name</label>
                    <input
                      required
                      type="text"
                      placeholder="John Doe"
                      className="w-full h-14 bg-brand-slate border border-gray-200 rounded-xl px-5 focus:ring-2 focus:ring-brand-orange outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 ml-1">Phone Number</label>
                    <input
                      required
                      type="tel"
                      placeholder="+1 (403) 000-0000"
                      className="w-full h-14 bg-brand-slate border border-gray-200 rounded-xl px-5 focus:ring-2 focus:ring-brand-orange outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 ml-1">What's the issue?</label>
                    <select className="w-full h-14 bg-brand-slate border border-gray-200 rounded-xl px-5 focus:ring-2 focus:ring-brand-orange outline-none appearance-none transition-all">
                      <option>Emergency Roof Leak</option>
                      <option>Missing Shingles</option>
                      <option>New Roof Installation</option>
                      <option>Gutter Repair</option>
                    </select>
                  </div>
                </div>

                <button type="submit" className="w-full btn-primary btn-sleek !py-5 text-lg shadow-xl shadow-orange-500/30">
                  Get Free Inspection
                </button>
                
                <div className="mt-8 pt-8 border-t border-gray-100 flex items-center gap-4">
                  <div className="flex -space-x-3">
                    {["JD", "SK", "AM"].map((init, i) => (
                      <div key={i} className={`w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold shadow-sm ${i === 0 ? "bg-blue-100" : i === 1 ? "bg-orange-100" : "bg-green-100"}`}>
                        {init}
                      </div>
                    ))}
                  </div>
                  <p className="text-[11px] text-gray-500 font-semibold uppercase tracking-wider">Join 50+ Calgary residents served this month</p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
