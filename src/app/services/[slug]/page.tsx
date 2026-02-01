import { servicesData } from "../data";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getButtonClasses } from "@/components/ui/Button";
import { Check, ArrowLeft } from "lucide-react";

export function generateStaticParams() {
    return servicesData.map((service) => ({
        slug: service.id,
    }));
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const service = servicesData.find((s) => s.id === slug);

    if (!service) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-obsidian text-pearl">
            {/* --- Hero Section --- */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <Image
                        src={service.heroImage}
                        alt={service.title}
                        fill
                        className="object-cover opacity-50"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-transparent" />
                </div>

                <div className="container mx-auto px-6 relative z-10 text-center">
                    <MotionH1 className="text-5xl md:text-7xl font-serif text-white mb-6">
                        {service.title}
                    </MotionH1>
                    <p className="text-xl text-pearl/80 max-w-2xl mx-auto font-light">
                        {service.description}
                    </p>
                </div>
            </section>

            {/* --- Content Section --- */}
            <section className="py-24">
                <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Left: Details & Benefits */}
                    <div className="space-y-12">
                        <div>
                            <h2 className="text-3xl font-serif text-gold mb-6">Overview</h2>
                            <p className="text-lg leading-relaxed text-pearl/80">
                                {service.details}
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-serif text-white mb-6">Key Benefits</h3>
                            <ul className="space-y-4">
                                {service.benefits.map((benefit, index) => (
                                    <li key={index} className="flex items-start gap-4">
                                        <div className="mt-1 w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                                            <Check size={14} className="text-gold" />
                                        </div>
                                        <span className="text-pearl/90">{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="pt-8">
                            <Link href="/booking" className={getButtonClasses("primary", "lg")}>
                                <span className="relative z-10">Book Consultation</span>
                            </Link>
                        </div>
                    </div>

                    {/* Right: Process & visual context */}
                    <div className="space-y-12">
                        <div className="bg-neutral-900/50 border border-white/5 rounded-2xl p-8">
                            <h3 className="text-2xl font-serif text-white mb-8">The Process</h3>
                            <div className="space-y-8">
                                {service.process.map((step, index) => (
                                    <div key={index} className="relative pl-8 border-l border-white/10 last:border-0 pb-8 last:pb-0">
                                        <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-gold shadow-[0_0_10px_rgba(212,175,55,0.5)]" />
                                        <h4 className="text-lg font-bold text-white mb-2">{step.step}</h4>
                                        <p className="text-pearl/60 text-sm leading-relaxed">{step.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10">
                            {/* Optional secondary image or video could go here, using hero for now as placeholder context */}
                            <Image
                                src={service.heroImage}
                                alt="Process"
                                fill
                                className="object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* --- Back Link --- */}
            <div className="container mx-auto px-6 pb-24">
                <Link href="/services" className="inline-flex items-center gap-2 text-gold hover:text-white transition-colors uppercase text-sm tracking-widest font-bold">
                    <ArrowLeft size={16} /> Back to Treatments
                </Link>
            </div>
        </main>
    );
}

// Minimal placeholder for motion.h1 to avoid client component requirement for the whole page if possible, 
// or I can just make this a client component. Making it client for simplicity of animations is often easier.
// BUT, generateStaticParams works best with Server Components. 
// I will render standard HTML tags for SEO and simplicity, or add "use client" if I strictly need motion.
// Given strict instructions for aesthetics, I should probably use "use client" but mixing static params is fine.
// Actually, let's keep it server-side for better SEO and performance, and just use standard classes for animations or a client wrapper if needed.
// For now, I'll use a standard h1 with classes.
function MotionH1({ children, className }: { children: React.ReactNode, className?: string }) {
    return <h1 className={`animate-fade-in-up ${className}`}>{children}</h1>;
}
