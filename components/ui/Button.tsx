"use client";

import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes, forwardRef } from "react";

type ButtonVariant = "primary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
    primary:
        "bg-gold text-black font-semibold hover:bg-gold-light active:bg-gold-dark shadow-[0_4px_20px_rgba(200,169,110,0.25)] hover:shadow-[0_6px_30px_rgba(200,169,110,0.4)] btn-shimmer",
    outline:
        "border border-gold/60 text-gold hover:bg-gold/10 hover:border-gold hover:shadow-[0_0_20px_rgba(200,169,110,0.15)] active:bg-gold/20",
    ghost:
        "text-text-muted hover:text-gold hover:bg-white/5",
};

const sizeStyles: Record<ButtonSize, string> = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", fullWidth, children, ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center gap-2 rounded-xl font-sans font-medium transition-all duration-300 cursor-pointer",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                    "disabled:opacity-50 disabled:pointer-events-none",
                    "active:scale-[0.97]",
                    variantStyles[variant],
                    sizeStyles[size],
                    fullWidth && "w-full",
                    className
                )}
                {...props}
            >
                {children}
            </button>
        );
    }
);

Button.displayName = "Button";
export default Button;
