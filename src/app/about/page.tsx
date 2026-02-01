"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AboutPage() {
    return (
        <main className="min-h-screen pt-32 pb-24 bg-obsidian text-pearl">

            {/* Intro */}
            <section className="container mx-auto px-6 mb-32 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl md:text-8xl font-serif font-bold text-white mb-8"
                >
                    We Are <span className="text-gold">Lumina</span>.
                </motion.h1>
                <p className="max-w-3xl mx-auto text-xl text-pearl/60 leading-relaxed font-sans">
                    Born from a desire to merge clinical precision with spa-like serenity. We believe a dental visit should be a restorative experience for both your smile and your spirit.
                </p>
            </section>

            {/* Story Section */}
            <section className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                    <Image
                        src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2068&auto=format&fit=crop"
                        alt="Clinic Interior"
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="space-y-8">
                    <h2 className="text-4xl font-serif text-gold">The Antigravity Philosophy</h2>
                    <p className="text-pearl/70 leading-loose">
                        Traditional dentistry feels heavy—heavy with anxiety, sounds, and stark lights. At Lumina, we defy this gravity.
                        <br /><br />
                        Our "Antigravity" approach combines noise-canceling acoustics, weightless dental chairs, and a visual language that floats. Every detail is curated to lift the weight off your shoulders the moment you step in.
                    </p>
                    <div className="grid grid-cols-2 gap-8 pt-8">
                        <div>
                            <h3 className="text-3xl font-bold text-white mb-2">500+</h3>
                            <p className="text-sm text-pearl/50 uppercase tracking-widest">Smiles Transformed</p>
                        </div>
                        <div>
                            <h3 className="text-3xl font-bold text-white mb-2">15+</h3>
                            <p className="text-sm text-pearl/50 uppercase tracking-widest">Years Experience</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Placeholders */}
            <section className="container mx-auto px-6 text-center">
                <h2 className="text-4xl font-serif mb-16">Meet the Visionaries</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            name: "Dr. Elena Vance",
                            role: "Founder & Lead Cosmetic Dentist",
                            image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=800&auto=format&fit=crop"
                        },
                        {
                            name: "Dr. Julian Black",
                            role: "Orthodontic Specialist",
                            image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop"
                        },
                        {
                            name: "Dr. Sarah Lin",
                            role: "Periodontist & Surgeon",
                            image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop"
                        }
                    ].map((doctor) => (
                        <div key={doctor.name} className="group cursor-pointer">
                            <div className="relative aspect-[3/4] mb-6 overflow-hidden rounded-lg bg-neutral-900 border border-white/5">
                                <Image
                                    src={doctor.image}
                                    alt={doctor.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0 grayscale"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>
                            <h3 className="text-xl font-serif text-white group-hover:text-gold transition-colors">{doctor.name}</h3>
                            <p className="text-sm text-pearl/50">{doctor.role}</p>
                        </div>
                    ))}
                </div>
            </section>

        </main>
    );
}
