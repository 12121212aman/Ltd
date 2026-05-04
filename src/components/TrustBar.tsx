import { ShieldCheck, Award, Clock, Users } from "lucide-react";

export default function TrustBar() {
  const stats = [
    { icon: <Users size={24} />, label: "500+ Projects Completed", value: "Built to Last" },
    { icon: <Award size={24} />, label: "10+ Years Experience", value: "Expert Quality" },
    { icon: <Clock size={24} />, label: "Fast Response Time", value: "24/7 Support" },
    { icon: <ShieldCheck size={24} />, label: "Full Guaranteed Work", value: "Certified Service" },
  ];

  return (
    <div className="bg-brand-navy py-12 relative z-20 border-y border-white/5 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-0">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex items-center w-full justify-center md:justify-start gap-8">
              <div className="flex flex-col items-center md:items-start group">
                <span className="text-brand-orange font-display font-extrabold text-3xl md:text-4xl mb-1 group-hover:scale-110 transition-transform duration-300">
                  {stat.label.split(' ')[0]}
                </span>
                <span className="text-gray-400 text-[10px] uppercase tracking-[0.2em] font-bold">
                  {stat.label.split(' ').slice(1).join(' ')}
                </span>
              </div>
              {idx < stats.length - 1 && (
                <div className="hidden md:block w-px h-12 bg-white/10 mx-auto"></div>
              )}
            </div>
          ))}
          <div className="hidden lg:flex flex-col max-w-[200px] border-l border-white/10 pl-8">
            <span className="text-[10px] text-gray-400 uppercase tracking-widest leading-none mb-2 font-bold">Headquarters</span>
            <span className="text-xs font-semibold text-gray-200 leading-relaxed">3810 16 St SE, Calgary, AB T2G 3R7</span>
          </div>
        </div>
      </div>
    </div>
  );
}
