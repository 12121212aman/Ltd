import { Star, MessageSquareQuote } from "lucide-react";
import { TESTIMONIALS } from "../constants";

export default function Testimonials() {
  return (
    <section className="py-24 bg-brand-gray-light">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-brand-orange/10 text-brand-orange mb-6">
            <MessageSquareQuote size={32} />
          </div>
          <h2 className="text-3xl md:text-5xl mb-6">What Our Clients Say</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            We take pride in our reputation. See why homeowners and businesses across Calgary choose Conterbury Roofing Ltd.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, idx) => (
            <div key={idx} className="card-sleek card-hover p-10 flex flex-col">
              <div className="flex gap-1 mb-8">
                {[...Array(testimonial.stars)].map((_, i) => (
                  <Star key={i} size={18} className="text-brand-orange fill-brand-orange" />
                ))}
              </div>
              <p className="text-brand-navy font-medium mb-10 italic flex-grow text-lg leading-relaxed">
                "{testimonial.review}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-slate rounded-2xl flex items-center justify-center text-brand-orange font-bold text-lg border border-gray-100 shadow-sm">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-brand-navy leading-none mb-1">{testimonial.name}</div>
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{testimonial.source} Verified</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
            <div className="flex flex-wrap items-center justify-center gap-8 opacity-40 grayscale">
                <img src="https://img.business.com/rc/300x200/aHR0cHM6Ly93d3cuYnVzaW5lc3MuY29tL2ltYWdlcy9nb29nbGUtbG9nby1wbmcucG5n" alt="Google" className="h-6" />
                <img src="https://homestars.com/assets/homestars-logo-187588e7a7a1c5d6f4675e0766e6e2e5.svg" alt="HomeStars" className="h-8" />
                <img src="https://www.bbb.org/Global/Content/Images/Logos/BBB-Logo-Horizontal-Large.png" alt="BBB" className="h-8" />
            </div>
        </div>
      </div>
    </section>
  );
}
