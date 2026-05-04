/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import MobileBottomBar from "./components/MobileBottomBar";
import Chatbot from "./components/Chatbot";

export default function App() {
  return (
    <main className="relative min-h-screen bg-brand-slate">
      <Navbar />
      <Hero />
      <TrustBar />
      <Services />
      <WhyChooseUs />
      <section className="bg-brand-navy py-24 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl !text-white mb-8">Need Urgent Roofing Help?</h2>
          <p className="text-xl text-white/70 mb-10">
            Don't let a small leak turn into a costly rebuild. Our emergency team is ready to respond.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a href="tel:+14032348582" className="btn-primary btn-sleek text-lg">
              Call Agent: +1 403-234-8582
            </a>
            <a href="#contact" className="btn-outline btn-sleek text-lg !bg-transparent !text-white !border-white/30 hover:!bg-white/10">
              Request Free Inspection
            </a>
          </div>
        </div>
      </section>
      <Gallery />
      <Testimonials />
      <ContactSection />
      <Footer />
      <Chatbot />
      <MobileBottomBar />
    </main>
  );
}
