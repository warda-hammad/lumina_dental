"use client";

import { YouTubeGallery } from "@/components/features/YouTubeGallery";
import { BeforeAfterSlider } from "@/components/features/BeforeAfterSlider";

export default function GalleryPage() {
    return (
        <main className="min-h-screen pt-32 pb-24 bg-obsidian text-pearl">

            {/* Header */}
            <div className="container mx-auto px-6 mb-24 text-center">
                <h2 className="text-gold uppercase tracking-widest text-sm font-bold mb-4">Portfolio</h2>
                <h1 className="text-5xl md:text-7xl font-serif text-white">Visual Proof</h1>
                <p className="max-w-2xl mx-auto mt-6 text-pearl/60 text-lg">
                    Explore the tangible results of our Antigravity approach. Real patients, real smiles.
                </p>
            </div>

            {/* Case Studies (Before/After) */}
            <section className="container mx-auto px-6 mb-32">
                <h2 className="text-3xl font-serif text-white mb-12 border-b border-white/10 pb-6">Smile Makeovers</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {[
                        {
                            title: "10 Unit Porcelain Veneers",
                            doctor: "Dr. Elena Vance",
                            before: "/images/gallery/veneer-before.png",
                            after: "/images/gallery/veneer-after.png"
                        },
                        {
                            title: "Invisalign + Laser Whitening",
                            doctor: "Dr. Julian Black",
                            before: "/images/gallery/whitening-before.png",
                            after: "/images/gallery/whitening-after.png"
                        },
                        {
                            title: "Full Mouth Rehabilitation",
                            doctor: "Dr. Sarah Lin",
                            before: "/images/gallery/fullmouth-before.png",
                            after: "/images/gallery/fullmouth-after.png"
                        },
                        {
                            title: "Composite Bonding",
                            doctor: "Dr. Elena Vance",
                            before: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop",
                            after: "https://images.unsplash.com/photo-1629909615184-74f495363b67?q=80&w=800&auto=format&fit=crop"
                        }
                    ].map((item, index) => (
                        <div key={index} className="space-y-4">
                            <BeforeAfterSlider
                                beforeImage={item.before}
                                afterImage={item.after}
                                alt={`${item.title} - Before and After`}
                            />
                            <div className="flex justify-between items-center px-2">
                                <h3 className="font-bold text-gold">{item.title}</h3>
                                <span className="text-xs uppercase tracking-widest text-pearl/50">{item.doctor}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Video Gallery */}
            <YouTubeGallery />

        </main>
    );
}
