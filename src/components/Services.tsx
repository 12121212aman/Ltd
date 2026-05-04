import { motion } from "motion/react";
import { Hammer, Home, ShieldAlert, ArrowRight } from "lucide-react";
import { SERVICES } from "../constants";

const iconMap: Record<string, any> = {
  Hammer: Hammer,
  Home: Home,
  ShieldAlert: ShieldAlert,
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-brand-gray-light">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-brand-orange text-sm font-bold uppercase tracking-widest mb-3">Our Expertise</h2>
          <h2 className="text-3xl md:text-5xl mb-6">Quality Roofing Solutions</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            We offer specialized roofing services tailored to the unique climate of Calgary, ensuring your home stays dry and safe in any weather.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => {
            const IconComp = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="card-sleek card-hover overflow-hidden flex flex-col group"
              >
                <div className="h-56 overflow-hidden relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-brand-navy/20 group-hover:bg-transparent transition-colors"></div>
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-2xl text-brand-orange shadow-lg">
                    <IconComp size={24} />
                  </div>
                </div>
                
                <div className="p-10 flex flex-col flex-grow">
                  <h3 className="text-2xl font-extrabold mb-4 text-brand-navy">
                    {service.title.split(' ')[0]} <span className="text-brand-orange">{service.title.split(' ')[1]}</span>
                  </h3>
                  <p className="text-gray-500 mb-8 flex-grow leading-relaxed font-medium">
                    {service.description}
                  </p>
                  <a
                    href="#contact"
                    className="btn-outline btn-sleek !py-3 group/link w-full sm:w-fit"
                  >
                    Learn More <ArrowRight size={18} className="transition-transform group-hover/link:translate-x-1" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
