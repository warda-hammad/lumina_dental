"use client";

import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function ContactPage() {
    return (
        <main className="min-h-screen pt-32 pb-24 px-6 bg-obsidian text-pearl">
            <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

                {/* Info Side */}
                <div className="space-y-12">
                    <div className="space-y-4">
                        <h1 className="text-5xl md:text-7xl font-serif text-white">
                            Get in Touch
                        </h1>
                        <p className="text-pearl/60 text-lg">
                            We look forward to welcoming you to our sanctuary of dental wellness.
                        </p>
                    </div>

                    <div className="space-y-8">
                        <div className="flex items-start gap-6">
                            <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                                <MapPin className="text-gold" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2 text-white">Location</h3>
                                <p className="text-pearl/70">123 Luxury Avenue, Obsidian Tower<br />Suite 101, New York, NY 10001</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-6">
                            <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                                <Phone className="text-gold" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2 text-white">Phone</h3>
                                <p className="text-pearl/70">+1 (555) 123-4567</p>
                                <p className="text-xs text-pearl/40 mt-1">Mon-Fri, 9am - 6pm</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-6">
                            <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                                <Mail className="text-gold" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2 text-white">Email</h3>
                                <p className="text-pearl/70">hello@luminadental.com</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Map Side */}
                <div className="h-[500px] w-full bg-neutral-900 rounded-2xl overflow-hidden border border-white/5 relative grayscale hover:grayscale-0 transition-all duration-700">
                    {/* Placeholder for Google Map */}
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d-73.98731968482413!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1626359560411!5m2!1sen!2sus"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                    />
                    <div className="absolute inset-0 pointer-events-none bg-gold/5 mix-blend-overlay" />
                </div>

            </div>
        </main>
    );
}
