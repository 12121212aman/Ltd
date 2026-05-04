import { motion } from "motion/react";
import BeforeAfterSlider from "./BeforeAfterSlider";

const projects = [
  { id: 1, title: "Modern Asphalt Roof", category: "Installation", image: "https://images.unsplash.com/photo-1541829070764-84a7d30dee62?q=80&w=1200" },
  { id: 2, title: "Commercial Repair", category: "Commercial", image: "https://images.unsplash.com/photo-1505798577917-a65157d3320a?q=80&w=1200" },
  { id: 3, title: "New Build Calgary", category: "Construction", image: "https://images.unsplash.com/photo-1448630360428-65ff2c025c79?q=80&w=1200" },
  { id: 4, title: "Emergency Service", category: "Response", image: "https://images.unsplash.com/photo-1628744448839-47702d049626?q=80&w=1200" },
  { id: 5, title: "Roof Repair & Maint", category: "Repair", image: "https://images.unsplash.com/photo-1632759162353-09983ed6457a?q=80&w=1200" },
  { id: 6, title: "Storm Damage Fix", category: "Insurance", image: "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?q=80&w=1200" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl text-left">
            <h2 className="text-brand-orange text-sm font-bold uppercase tracking-widest mb-3">Our Work</h2>
            <h2 className="text-4xl md:text-5xl mb-0">Completed Projects</h2>
          </div>
          <p className="text-gray-500 max-w-md">
            Take a look at some of our recent roofing projects across Calgary and surrounding areas.
          </p>
        </div>

        {/* Project Transformations Section */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-extrabold text-brand-navy mb-4">Project Transformations</h3>
            <p className="text-gray-500 font-medium">Slide to witness the remarkable quality of our roofing restoration and installation work.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                before: "https://images.unsplash.com/photo-1521111993282-f04907a0c7ed?q=80&w=1200&fit=crop",
                after: "https://images.unsplash.com/photo-1541829070764-84a7d30dee62?q=80&w=1200&fit=crop",
                beforeLabel: "Prior Leakage Damage",
                afterLabel: "Premium Installation",
                desc: "Residential Overhaul in SE Calgary"
              },
              {
                before: "https://images.unsplash.com/photo-1632759162353-09983ed6457a?q=80&w=1200&auto=format&fit=crop",
                after: "https://images.unsplash.com/photo-1448630360428-65ff2c025c79?q=80&w=1200&auto=format&fit=crop",
                beforeLabel: "Severe Storm Damage",
                afterLabel: "Structural Fix",
                desc: "Storm Restoration & Reinforcement"
              },
              {
                before: "https://images.unsplash.com/photo-1508248467877-926871a2d242?q=80&w=1200&auto=format&fit=crop",
                after: "https://images.unsplash.com/photo-1505798577917-a65157d3320a?q=80&w=1200&auto=format&fit=crop",
                beforeLabel: "Worn Commercial Roof",
                afterLabel: "Modern TPO System",
                desc: "Industrial Warehouse Waterproofing"
              },
              {
                before: "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?q=80&w=1200&auto=format&fit=crop",
                after: "https://images.unsplash.com/photo-1626353982422-3866d9f8c6eb?q=80&w=1200&auto=format&fit=crop",
                beforeLabel: "20+ Year Old Roof",
                afterLabel: "Finished New Roof",
                desc: "Energy Efficient Shingle Upgrade"
              }
            ].map((comp, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="space-y-4"
              >
                <BeforeAfterSlider 
                  beforeImage={comp.before} 
                  afterImage={comp.after}
                  beforeLabel={comp.beforeLabel}
                  afterLabel={comp.afterLabel}
                />
                <div className="flex justify-between items-center px-2">
                  <h4 className="font-bold text-brand-navy">{comp.desc}</h4>
                  <span className="text-[10px] font-extrabold text-brand-orange uppercase tracking-widest bg-brand-orange/10 px-3 py-1 rounded-full">Completed</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold text-brand-navy mb-2">Our Full Portfolio</h3>
          <p className="text-gray-500">A collection of premium roofing projects across the Calgary area.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="relative group overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer"
            >
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-brand-orange text-xs font-bold uppercase mb-1">{project.category}</span>
                <h3 className="text-white text-xl font-bold">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
