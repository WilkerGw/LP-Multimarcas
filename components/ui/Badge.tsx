import { cn } from "@/lib/utils";

interface BadgeProps {
    children: React.ReactNode;
    variant?: "gold" | "dark" | "outline";
    className?: string;
}

export default function Badge({ children, variant = "gold", className }: BadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center px-3 py-1 text-xs font-semibold tracking-wider uppercase rounded-full",
                variant === "gold" && "bg-gold/15 text-gold border border-gold/30 shadow-[0_0_15px_rgba(200,169,110,0.1)]",
                variant === "dark" && "bg-surface-2/80 backdrop-blur-sm text-text-muted border border-white/10",
                variant === "outline" && "border border-gold/40 text-gold",
                className
            )}
        >
            {children}
        </span>
    );
}
