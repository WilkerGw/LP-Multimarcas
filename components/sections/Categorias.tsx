"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { staggerContainer, fadeUp } from "@/lib/animations";
import { categorias } from "@/data/mock";
import { cn } from "@/lib/utils";
import * as LucideIcons from "lucide-react";

type LucideIconName = keyof typeof LucideIcons;

export default function Categorias() {
    const [active, setActive] = useState<string | null>(null);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section className="py-10 pt-20 bg-primary section-glow-top overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 md:px-6">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-8"
                >
                    <span className="text-gold/60 text-xs font-semibold tracking-[0.2em] uppercase block mb-2">Navegue</span>
                    <h2 className="font-display text-3xl md:text-4xl font-bold">
                        Explore por <span className="gold-gradient-text">Categoria</span>
                    </h2>
                </motion.div>

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
                >
                    {categorias.map((cat) => {
                        const IconComponent = LucideIcons[cat.icone as LucideIconName] as React.ComponentType<{ size?: number; className?: string }>;
                        const isActive = active === cat.slug;
                        const hasImage = !!cat.imagem;
                        const isVerTudo = cat.slug === "todos";

                        const innerContent = (
                            <>
                                {/* Icon */}
                                <div className={cn(
                                    "w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-all duration-300 backdrop-blur-md",
                                    isActive
                                        ? "bg-gold/20 border border-gold/40"
                                        : "bg-white/10 border border-white/10 group-hover:bg-gold/15 group-hover:border-gold/30"
                                )}>
                                    {IconComponent && (
                                        <IconComponent
                                            size={20}
                                            className={cn(
                                                "transition-colors duration-300",
                                                isActive ? "text-gold" : "text-white/70 group-hover:text-gold"
                                            )}
                                        />
                                    )}
                                </div>
                                {/* Name */}
                                <span className={cn(
                                    "text-sm font-semibold tracking-wide transition-colors duration-300",
                                    isActive ? "text-gold" : "text-white group-hover:text-gold"
                                )}>
                                    {cat.nome}
                                </span>
                            </>
                        );

                        if (isVerTudo) {
                            return (
                                <motion.div key={cat.id} variants={fadeUp}>
                                    <Link href="/veiculos" className="block">
                                        <div className={cn(
                                            "relative w-full group rounded-2xl border overflow-hidden transition-all duration-500 cursor-pointer",
                                            "h-36 md:h-40 flex items-center justify-center",
                                            "border-white/10 hover:border-gold/30 hover:shadow-[0_0_20px_rgba(200,169,110,0.1)]"
                                        )}>
                                            <div className="absolute inset-0 bg-white/4 group-hover:bg-gold/5 transition-all duration-500" />
                                            <div className="relative z-10 flex flex-col items-center justify-center h-full p-4 pb-5">
                                                {innerContent}
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            );
                        }

                        return (
                            <motion.div key={cat.id} variants={fadeUp}>
                                <button
                                    onClick={() => setActive(isActive ? null : cat.slug)}
                                    className={cn(
                                        "relative w-full group rounded-2xl border overflow-hidden transition-all duration-500 cursor-pointer",
                                        hasImage ? "h-36 md:h-40" : "h-32 md:h-36 flex items-center justify-center",
                                        isActive
                                            ? "border-gold/60 shadow-[0_0_30px_rgba(200,169,110,0.2)] ring-1 ring-gold/30"
                                            : "border-white/10 hover:border-gold/30 hover:shadow-[0_0_20px_rgba(200,169,110,0.1)]"
                                    )}
                                >
                                    {hasImage && (
                                        <Image
                                            src={cat.imagem!}
                                            alt={cat.nome}
                                            fill
                                            className={cn(
                                                "object-cover transition-transform duration-700",
                                                isActive ? "scale-105" : "group-hover:scale-105"
                                            )}
                                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                        />
                                    )}
                                    <div className={cn(
                                        "absolute inset-0 transition-all duration-500",
                                        hasImage
                                            ? "bg-linear-to-t from-black/90 via-black/40 to-black/10 group-hover:from-black/80 group-hover:via-black/30"
                                            : "bg-white/4 group-hover:bg-gold/5"
                                    )} />
                                    {isActive && <div className="absolute inset-0 bg-gold/10 mix-blend-overlay" />}
                                    <div className={cn(
                                        "relative z-10 flex flex-col items-center justify-end h-full p-4 pb-5",
                                        !hasImage && "justify-center"
                                    )}>
                                        {innerContent}
                                    </div>
                                </button>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
