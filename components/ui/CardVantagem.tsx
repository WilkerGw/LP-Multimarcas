"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import * as LucideIcons from "lucide-react";
import type { Vantagem } from "@/types";

type LucideIconName = keyof typeof LucideIcons;

export default function CardVantagem({ vantagem, index }: { vantagem: Vantagem; index?: number }) {
    const IconComponent = LucideIcons[vantagem.icone as LucideIconName] as React.ComponentType<{ size?: number; className?: string }>;

    return (
        <motion.div
            variants={fadeUp}
            className="group relative p-8 rounded-2xl bg-white/[0.02] backdrop-blur-sm border border-white/[0.06] transition-all duration-500 hover:border-gold/30 hover:shadow-[0_0_40px_rgba(200,169,110,0.06)] overflow-hidden"
        >
            {/* Gold top border on hover */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold/0 to-transparent group-hover:via-gold/60 transition-all duration-500" />

            {/* Decorative number */}
            {typeof index === "number" && (
                <span className="absolute top-4 right-5 font-impact text-5xl text-white/[0.03] leading-none select-none">
                    {String(index + 1).padStart(2, "0")}
                </span>
            )}

            <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-5 group-hover:bg-gold/15 group-hover:shadow-[0_0_20px_rgba(200,169,110,0.2)] transition-all duration-500">
                {IconComponent && <IconComponent size={24} className="text-gold" />}
            </div>
            <h3 className="font-sans font-semibold text-text-primary text-lg mb-2">{vantagem.titulo}</h3>
            <p className="text-text-muted text-sm leading-relaxed">{vantagem.descricao}</p>
        </motion.div>
    );
}
