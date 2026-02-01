import { BookingForm } from "@/components/features/BookingForm";

export default function BookingPage() {
    return (
        <main className="min-h-screen pt-32 pb-24 px-6 bg-[url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2068&auto=format&fit=crop')] bg-cover bg-center bg-fixed relative">
            <div className="absolute inset-0 bg-obsidian/90 backdrop-blur-sm" />

            <div className="relative z-10 container mx-auto">
                <div className="text-center mb-16 space-y-4">
                    <h1 className="text-5xl md:text-6xl font-serif text-white">
                        Schedule Your Visit
                    </h1>
                    <p className="text-pearl/70 max-w-xl mx-auto">
                        Take the first step towards your perfect smile. Our concierge team is ready to curate your experience.
                    </p>
                </div>

                <BookingForm />
            </div>
        </main>
    );
}
