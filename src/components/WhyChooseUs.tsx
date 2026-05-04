import { CheckCircle2, ShieldCheck, Zap, Award } from "lucide-react";

export default function WhyChooseUs() {
  const benefits = [
    {
      title: "10+ Years of Local Experience",
      desc: "We understand Calgary's unique weather challenges, from heavy snow to summer hail.",
      icon: <Award className="text-brand-orange" size={28} />
    },
    {
      title: "Expert Licensed Roofers",
      desc: "Our team is fully certified, insured, and committed to industry-leading safety standards.",
      icon: <CheckCircle2 className="text-brand-orange" size={28} />
    },
    {
      title: "Same-Day Emergency Response",
      desc: "Small leaks can become big problems. We offer rapid inspections to mitigate damage.",
      icon: <Zap className="text-brand-orange" size={28} />
    },
    {
      title: "Full Warranty on Workmanship",
      desc: "We stand behind our work with comprehensive warranties, giving you total peace of mind.",
      icon: <ShieldCheck className="text-brand-orange" size={28} />
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-brand-orange/10 rounded-full blur-3xl"></div>
            <div className="relative grid grid-cols-2 gap-6">
              <img 
                src="https://images.unsplash.com/photo-1541829070764-84a7d30dee62?q=80&w=600" 
                alt="Roofing Work 1" 
                referrerPolicy="no-referrer"
                className="rounded-[32px] shadow-2xl mt-12 border-8 border-white" 
              />
              <img 
                src="https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?q=80&w=600" 
                alt="Roofing Work 2" 
                referrerPolicy="no-referrer"
                className="rounded-[32px] shadow-2xl border-8 border-white" 
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-md p-8 rounded-[32px] shadow-2xl border border-white/20 hidden min-[1100px]:block text-center min-w-[180px]">
                <div className="text-5xl font-extrabold text-brand-navy mb-1 tracking-tighter">10+</div>
                <div className="text-[10px] font-bold text-brand-orange uppercase tracking-[0.2em]">Years in Calgary</div>
              </div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <h2 className="text-brand-orange text-sm font-bold uppercase tracking-widest mb-3">Why Choose Us</h2>
            <h2 className="text-3xl md:text-5xl mb-8">Professionalism in Every Shingle</h2>
            <p className="text-lg text-gray-500 mb-12">
              At Conterbury Roofing Ltd, we don't just fix roofs; we build lasting relationships through quality service and honest communication.
            </p>
            
            <div className="space-y-8">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="flex gap-6">
                  <div className="flex-shrink-0 bg-brand-gray-light p-3 rounded-2xl h-fit">
                    {benefit.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-brand-navy mb-2">{benefit.title}</h4>
                    <p className="text-gray-500">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
