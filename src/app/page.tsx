"use client";


import Link from "next/link";
import { motion } from "framer-motion";
import { FloatingElement } from "@/components/ui/FloatingElement";
import { getButtonClasses } from "@/components/ui/Button";
import { BeforeAfterSlider } from "@/components/features/BeforeAfterSlider";
import { ArrowRight, Star } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-obsidian text-pearl overflow-hidden">

      {/* --- HERO SECTION --- */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Cinematic Background Video Placeholder */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/50 to-transparent z-10" />
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-30 invert-[.05]"
          >
            {/* Using a generic reliable placeholder for now */}
            <source src="https://assets.mixkit.co/videos/preview/mixkit-white-abstract-technology-structure-2200-large.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Content */}
        <div className="container mx-auto px-6 relative z-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 2.6 }} // Delay for preloader
            className="space-y-8"
          >
            <h2 className="text-gold tracking-widest uppercase text-sm font-bold">
              Est. 2026 • New York
            </h2>
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight">
              Defy Gravity. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-white">
                Elevate Your Smile.
              </span>
            </h1>
            <p className="text-pearl/80 text-lg max-w-lg leading-relaxed font-sans">
              Experience the future of cosmetic dentistry. Where precision meets luxury in a weightless environment designed for your absolute comfort.
            </p>
            <div className="flex gap-4 pt-4">
              <Link href="/booking" className={getButtonClasses("primary", "lg")}>
                <span className="relative z-10">Book Consultation</span>
              </Link>
              <Link href="/services" className={getButtonClasses("outline", "lg")}>
                <span className="relative z-10">Explore Services</span>
              </Link>
            </div>
          </motion.div>

          {/* Floating Visuals */}
          <div className="relative h-[500px] hidden md:block">
            <FloatingElement duration={6} depth={2} className="absolute top-1/4 right-0 z-10">
              <div className="w-64 h-64 bg-gradient-to-br from-gold/20 to-transparent rounded-full blur-3xl" />
            </FloatingElement>

            <FloatingElement duration={8} delay={1} className="absolute top-10 right-10">
              <div className="w-40 h-40 border border-white/10 rounded-full backdrop-blur-md flex items-center justify-center">
                <Star className="text-gold w-12 h-12" />
              </div>
            </FloatingElement>

            <FloatingElement duration={7} delay={0.5} className="absolute bottom-20 left-10">
              <div className="w-56 h-auto bg-neutral-900/80 backdrop-blur-xl p-6 rounded-2xl border border-white/5 shadow-2xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                    <Star size={20} className="text-gold" fill="currentColor" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">World Class</p>
                    <p className="text-xs text-white/50">Dental Care</p>
                  </div>
                </div>
                <p className="text-xs text-white/70 italic">"The most relaxing experience I've ever had."</p>
              </div>
            </FloatingElement>
          </div>
        </div>
      </section>

      {/* --- SHOWCASE SECTION --- */}
      <section className="py-24 bg-neutral-900/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h3 className="text-gold uppercase tracking-widest text-sm font-bold">Transformations</h3>
            <h2 className="text-4xl md:text-5xl font-serif">The Art of Perfection</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h3 className="text-3xl font-serif">Porcelain Veneers</h3>
              <p className="text-pearl/70 leading-relaxed">
                Our signature "Antigravity" veneers are ultra-thin, requiring minimal preparation while delivering maximum aesthetic impact. Designed to mimic the translucency of natural enamel.
              </p>
              <ul className="space-y-4">
                {["Minimal Prep", "Stain Resistant", "Natural Translucency"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gold">
                    <div className="h-px w-8 bg-gold" />
                    <span className="text-pearl">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/gallery" className="inline-flex items-center gap-2 text-gold hover:text-white transition-colors uppercase text-sm tracking-widest font-bold mt-4">
                View Full Gallery <ArrowRight size={16} />
              </Link>
            </div>

            <div className="relative">
              <BeforeAfterSlider
                beforeImage="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop"
                afterImage="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop"
                alt="Smile Transformation"
              />
              <div className="absolute -z-10 -bottom-10 -right-10 w-full h-full border border-gold/20 rounded-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5" />
        <div className="container mx-auto px-6 relative z-10 text-center space-y-8">
          <h2 className="text-5xl md:text-7xl font-serif max-w-4xl mx-auto leading-tight">
            Ready to <span className="italic text-gold">Ascend</span>?
          </h2>
          <p className="text-pearl/60 max-w-xl mx-auto">
            Book your consultation today and discover a dental experience that feels like floating on air.
          </p>
          <Link href="/booking" className={getButtonClasses("primary", "lg", "mt-8 scale-125")}>
            <span className="relative z-10">Begin Your Journey</span>
          </Link>
        </div>
      </section>

    </main>
  );
}
