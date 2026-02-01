"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { servicesData } from "./data";

export default function ServicesPage() {
    return (
        <main className="min-h-screen pt-32 pb-24 px-6 bg-obsidian text-pearl">
            <div className="container mx-auto">
                {/* Header */}
                <div className="text-center mb-20 space-y-6">
                    <h2 className="text-gold uppercase tracking-widest font-bold text-sm">Our Expertise</h2>
                    <h1 className="text-5xl md:text-7xl font-serif">Curated Treatments</h1>
                    <p className="max-w-2xl mx-auto text-lg text-pearl/60">
                        We combine art, science, and technology to deliver results that defy expectations.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {servicesData.map((service, index) => (
                        <Link href={`/services/${service.id}`} key={service.id}>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="group h-full relative bg-neutral-900/50 border border-white/5 p-8 rounded-2xl hover:border-gold/50 transition-colors duration-500 overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <ArrowUpRight className="text-gold" />
                                </div>

                                <div className="text-4xl mb-6 grayscale group-hover:grayscale-0 transition-all duration-500">
                                    {service.icon}
                                </div>

                                <h3 className="text-2xl font-serif mb-4 group-hover:text-gold transition-colors">
                                    {service.title}
                                </h3>

                                <p className="text-pearl/60 leading-relaxed group-hover:text-pearl/80 transition-colors">
                                    {service.description}
                                </p>

                                <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </div>
        </main>
    );
}
