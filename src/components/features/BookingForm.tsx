"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/Button";


const formSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Phone number must be at least 10 digits"),
    service: z.string().min(1, "Please select a service"),
    date: z.string().optional(),
    message: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export function BookingForm() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const onSubmit = async (data: FormData) => {
        // Simulate API call
        console.log(data);
        await new Promise((resolve) => setTimeout(resolve, 2000));
        alert("Appointment request sent! We will contact you shortly.");
        reset();
    };

    return (
        <div className="w-full max-w-xl mx-auto p-8 bg-neutral-900/50 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl">
            <h3 className="text-3xl font-serif text-center mb-8 text-pearl">
                Book Your <span className="text-gold">Visit</span>
            </h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-gold font-bold">Name</label>
                        <input
                            {...register("name")}
                            className="w-full bg-obsidian border border-white/10 rounded-lg p-3 text-pearl focus:border-gold focus:outline-none transition-colors"
                            placeholder="John Doe"
                        />
                        {errors.name && <span className="text-red-400 text-xs">{errors.name.message}</span>}
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-gold font-bold">Phone</label>
                        <input
                            {...register("phone")}
                            className="w-full bg-obsidian border border-white/10 rounded-lg p-3 text-pearl focus:border-gold focus:outline-none transition-colors"
                            placeholder="+1 (555) 000-0000"
                        />
                        {errors.phone && <span className="text-red-400 text-xs">{errors.phone.message}</span>}
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gold font-bold">Email</label>
                    <input
                        {...register("email")}
                        className="w-full bg-obsidian border border-white/10 rounded-lg p-3 text-pearl focus:border-gold focus:outline-none transition-colors"
                        placeholder="john@example.com"
                    />
                    {errors.email && <span className="text-red-400 text-xs">{errors.email.message}</span>}
                </div>

                <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gold font-bold">Service</label>
                    <select
                        {...register("service")}
                        className="w-full bg-obsidian border border-white/10 rounded-lg p-3 text-pearl focus:border-gold focus:outline-none transition-colors"
                    >
                        <option value="">Select a treatment...</option>
                        <option value="cosmetic">Cosmetic Dentistry</option>
                        <option value="whitening">Laser Whitening</option>
                        <option value="implants">Dental Implants</option>
                        <option value="checkup">General Checkup</option>
                    </select>
                    {errors.service && <span className="text-red-400 text-xs">{errors.service.message}</span>}
                </div>

                <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gold font-bold">Message (Optional)</label>
                    <textarea
                        {...register("message")}
                        rows={4}
                        className="w-full bg-obsidian border border-white/10 rounded-lg p-3 text-pearl focus:border-gold focus:outline-none transition-colors"
                        placeholder="Tell us about your concern..."
                    />
                </div>

                <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full"
                    variant="primary"
                >
                    {isSubmitting ? "Sending..." : "Request Appointment"}
                </Button>
            </form>
        </div>
    );
}
