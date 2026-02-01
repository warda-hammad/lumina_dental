"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FloatingElementProps {
    children: React.ReactNode;
    className?: string;
    depth?: number;
    duration?: number;
    delay?: number;
}

export function FloatingElement({
    children,
    className,
    duration = 6,
    delay = 0,
}: FloatingElementProps) {
    return (
        <motion.div
            className={cn("relative", className)}
            initial={{ y: 20, opacity: 0 }}
            animate={{
                y: [0, -20, 0],
                opacity: 1,
            }}
            transition={{
                y: {
                    duration: duration,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: delay,
                },
                opacity: { duration: 1, delay: delay * 0.5 }
            }}
        >
            {children}
        </motion.div>
    );
}
