import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-neutral-950 text-pearl/60 py-16 border-t border-white/5">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
                {/* Brand */}
                <div className="space-y-4">
                    <h2 className="text-2xl font-serif text-pearl">
                        Lumina <span className="text-gold">Dental</span>
                    </h2>
                    <p className="text-sm leading-relaxed max-w-xs">
                        Redefining the dental experience with antigravity aesthetics and
                        unparalleled luxury care.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-gold uppercase tracking-widest text-xs font-bold mb-6">
                        Explore
                    </h3>
                    <ul className="space-y-3 text-sm">
                        <li>
                            <Link href="/about" className="hover:text-gold transition-colors">
                                The Clinic
                            </Link>
                        </li>
                        <li>
                            <Link href="/services" className="hover:text-gold transition-colors">
                                Treatments
                            </Link>
                        </li>
                        <li>
                            <Link href="/gallery" className="hover:text-gold transition-colors">
                                Smile Gallery
                            </Link>
                        </li>
                        <li>
                            <Link href="/contact" className="hover:text-gold transition-colors">
                                Contact
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="text-gold uppercase tracking-widest text-xs font-bold mb-6">
                        Visit Us
                    </h3>
                    <address className="not-italic text-sm space-y-3">
                        <p>123 Luxury Avenue,</p>
                        <p>Obsidian Tower, Suite 101</p>
                        <p>New York, NY 10001</p>
                        <p className="pt-2 text-gold">hello@luminadental.com</p>
                        <p>+1 (555) 123-4567</p>
                    </address>
                </div>

                {/* Legal */}
                <div>
                    <h3 className="text-gold uppercase tracking-widest text-xs font-bold mb-6">
                        Legal
                    </h3>
                    <ul className="space-y-3 text-sm">
                        <li>
                            <Link href="/privacy" className="hover:text-gold transition-colors">
                                Privacy Policy
                            </Link>
                        </li>
                        <li>
                            <Link href="/terms" className="hover:text-gold transition-colors">
                                Terms of Service
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="container mx-auto px-6 mt-16 pt-8 border-t border-white/5 text-center text-xs text-pearl/40">
                &copy; {new Date().getFullYear()} Lumina Dental. All rights reserved.
            </div>
        </footer>
    );
}
