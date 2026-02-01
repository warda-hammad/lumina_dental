"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";
import Image from "next/image";

// Placeholder data simulating YouTube API response
const MOCK_VIDEOS = [
    {
        id: "hTwg12w_3o8", // Example Dental Video ID
        title: "The Art of the Smile Makeover",
        thumbnail: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "ysz5S6PUM-U",
        title: "Patient Journey: Sarah's Transformation",
        thumbnail: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "9xwazD5SyVg",
        title: "Behind the Scenes at Lumina",
        thumbnail: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop"
    }
];

export function YouTubeGallery() {
    const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

    return (
        <section className="py-24">
            <div className="container mx-auto px-6">
                <h2 className="text-4xl font-serif text-white mb-12">Cinematic Stories</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {MOCK_VIDEOS.map((video) => (
                        <motion.div
                            key={video.id}
                            whileHover={{ scale: 1.02 }}
                            className="group relative aspect-video bg-neutral-900 rounded-xl overflow-hidden cursor-pointer"
                            onClick={() => setSelectedVideo(video.id)}
                        >
                            <Image
                                src={video.thumbnail}
                                alt={video.title}
                                fill
                                className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                            />
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                                <div className="w-16 h-16 rounded-full bg-gold/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <Play className="text-obsidian fill-obsidian ml-1" />
                                </div>
                            </div>
                            <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/90 to-transparent">
                                <p className="text-white font-serif">{video.title}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Lightbox Player */}
            <AnimatePresence>
                {selectedVideo && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12"
                    >
                        <button
                            onClick={() => setSelectedVideo(null)}
                            className="absolute top-8 right-8 text-white hover:text-gold transition-colors"
                        >
                            <X size={32} />
                        </button>
                        <div className="w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                            <iframe
                                width="100%"
                                height="100%"
                                src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1`}
                                title="YouTube video player"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
