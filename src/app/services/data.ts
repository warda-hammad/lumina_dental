export interface ServiceData {
    id: string;
    title: string;
    description: string;
    icon: string;
    heroImage: string;
    details: string;
    benefits: string[];
    process: { step: string; description: string }[];
}

export const servicesData: ServiceData[] = [
    {
        id: "veneers",
        title: "Porcelain Veneers",
        description: "Ultra-thin porcelain shells custom-crafted to perfect your smile's shape and color.",
        icon: "💎",
        heroImage: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1600&auto=format&fit=crop",
        details: "Our signature porcelain veneers are designed to be indistinguishable from natural teeth. Using the finest ceramic materials, we create ultra-thin shells that adhere strictly to your enamel, correcting imperfections such as gaps, discoloration, and chips with minimal invasiveness.",
        benefits: [
            "Stain-resistant material stays bright forever",
            "Custom-shaded to match your unique complexion",
            "Minimal preparation preserves natural tooth structure",
            "Completed in as few as two visits"
        ],
        process: [
            { step: "Consultation", description: "We analyze your facial structure and design your ideal smile digitaly." },
            { step: "Preparation", description: "Minimal preparation of the tooth surface and placement of temporary veneers." },
            { step: "Reveal", description: "Bonding of your final custom-crafted porcelain veneers." }
        ]
    },
    {
        id: "whitening",
        title: "Laser Whitening",
        description: "Professional laser whitening treatments that lift years of stains in a single hour.",
        icon: "✨",
        heroImage: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1600&auto=format&fit=crop",
        details: "Experience the power of advanced laser technology. Our whitening treatments safely penetrate enamel to break down deep-set stains from coffee, wine, and aging, delivering results up to 8 shades lighter in just one session.",
        benefits: [
            "Immediate results in 60 minutes",
            "Reduced sensitivity compared to traditional methods",
            "Long-lasting brightness with proper care",
            "Safe for enamel and gums"
        ],
        process: [
            { step: "Protection", description: "Gums and lips are carefully protected." },
            { step: "Application", description: "Professional-grade whitening gel is applied to the teeth." },
            { step: "Activation", description: "Laser light activates the gel for rapid oxidation of stains." }
        ]
    },
    {
        id: "implants",
        title: "Dental Implants",
        description: "The gold standard in tooth replacement. Restore function and aesthetics permanently.",
        icon: "🔩",
        heroImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1600&auto=format&fit=crop",
        details: " dental implants provide the only permanent solution for tooth loss that mimics the structure of natural teeth. By integrating with your jawbone, they prevent bone loss and provide a stable foundation for crowns, bridges, or dentures.",
        benefits: [
            "Permanent solution that lasts a lifetime",
            "Prevents bone loss and facial sagging",
            "Functions and feels exactly like a natural tooth",
            "No impact on adjacent healthy teeth"
        ],
        process: [
            { step: "Analysis", description: "3D CT scan to assess bone density and plan placement." },
            { step: "Placement", description: "Surgical placement of the titanium post." },
            { step: "Restoration", description: "Attachment of the custom porcelain crown." }
        ]
    },
    {
        id: "invisalign",
        title: "Invisalign",
        description: "Clear aligner therapy to straighten your teeth discreetly and comfortably.",
        icon: "🦷",
        heroImage: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=1600&auto=format&fit=crop",
        details: "Straighten your teeth without the metal. Invisalign uses a series of custom-made, virtually invisible aligners that gradually shift your teeth into their ideal position. Removable and comfortable, they fit perfectly into your lifestyle.",
        benefits: [
            "Virtually invisible aligners",
            "Removable for eating and cleaning",
            "No emergency visits for broken wires",
            "Visualise your result before starting"
        ],
        process: [
            { step: "Scanning", description: "Digital scan of your teeth to create a 3D movement plan." },
            { step: "Aligners", description: "Receive your set of custom aligners." },
            { step: "Progress", description: "Switch to a new set every 1-2 weeks until perfection." }
        ]
    },
    {
        id: "full-mouth",
        title: "Full Mouth Reconstruction",
        description: "A comprehensive approach to restoring your entire smile's health and beauty.",
        icon: "🦁",
        heroImage: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1600&auto=format&fit=crop",
        details: "For complex cases involving wear, bite alignment issues, or missing teeth, full mouth reconstruction restores every aspect of your smile. We combine neuromuscular science with cosmetic artistry to rebuild your smile from the foundation up.",
        benefits: [
            "Restores proper bite alignment",
            "Eliminates jaw pain and headaches",
            "Rejuvenates facial appearance",
            "Comprehensive, long-term health solution"
        ],
        process: [
            { step: "Diagnosis", description: "Comprehensive evaluation of teeth, gums, muscles, and joints." },
            { step: "Planning", description: "Digital smile design and wax-ups to preview results." },
            { step: "Reconstruction", description: "Phased treatment plan to systematically restore your smile." }
        ]
    },
    {
        id: "facial-aesthetics",
        title: "Facial Aesthetics",
        description: "Complement your smile with Botox and dermal fillers for a youthful frame.",
        icon: "💉",
        heroImage: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=1600&auto=format&fit=crop",
        details: "A beautiful smile deserves a beautiful frame. Our facial aesthetic treatments, including Botox and dermal fillers, are administered by dental experts with profound knowledge of facial anatomy, ensuring natural, harmonious results.",
        benefits: [
            "Softens fine lines and wrinkles",
            "Enhances lip volume and shape",
            "Non-surgical with minimal downtime",
            "Holistic approach to facial beauty"
        ],
        process: [
            { step: "Consultation", description: "Discuss your aesthetic goals and areas of concern." },
            { step: "Treatment", description: "Precise injections targeting specific muscles or areas." },
            { step: "Results", description: "Noticeable improvement within days, lasting months." }
        ]
    }
];
