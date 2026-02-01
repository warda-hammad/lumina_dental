import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
}

const buttonVariants: Record<ButtonVariant, string> = {
    primary: "bg-gold text-obsidian border border-gold hover:bg-white hover:border-white transition-all duration-300",
    outline: "bg-transparent text-gold border border-gold hover:bg-gold hover:text-obsidian transition-all duration-300",
    ghost: "bg-transparent text-pearl hover:text-gold transition-colors",
};

const buttonSizes: Record<ButtonSize, string> = {
    sm: "px-4 py-2 text-xs",
    md: "px-8 py-3 text-sm",
    lg: "px-10 py-4 text-base",
};

export function getButtonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", className?: string) {
    return cn(
        "relative overflow-hidden rounded-full font-sans uppercase tracking-widest font-bold flex items-center justify-center gap-2 group",
        buttonVariants[variant],
        buttonSizes[size],
        className
    );
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={getButtonClasses(variant, size, className)}
                {...props}
            >
                <span className="relative z-10">{children}</span>
            </button>
        );
    }
);
Button.displayName = "Button";

export { Button };
