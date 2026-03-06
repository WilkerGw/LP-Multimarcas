"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { etapasPraticidade } from "@/data/mock";
import { staggerContainer, fadeUp } from "@/lib/animations";
import * as LucideIcons from "lucide-react";

export default function Praticidade() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-20px" });

    return (
        <section className="py-20 bg-surface relative section-glow-top">
            <div className="max-w-7xl mx-auto px-4 md:px-6">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <span className="text-gold/60 text-xs font-semibold tracking-[0.2em] uppercase block mb-3">Processo</span>
                    <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
                        Simples do jeito que <span className="gold-gradient-text">você merece</span>
                    </h2>
                </motion.div>

                {/* Desktop - Horizontal Timeline */}
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="hidden md:flex items-start justify-between relative"
                >
                    {/* Connecting line with glow */}
                    <div className="absolute top-10 left-[10%] right-[10%] h-px bg-gradient-to-r from-gold/0 via-gold/30 to-gold/0" />
                    <div className="absolute top-[39px] left-[10%] right-[10%] h-[3px] bg-gradient-to-r from-gold/0 via-gold/10 to-gold/0 blur-sm" />

                    {etapasPraticidade.map((etapa, idx) => {
                        const IconComponent = LucideIcons[etapa.icone as keyof typeof LucideIcons] as React.ElementType;
                        return (
                            <motion.div
                                key={idx}
                                variants={fadeUp}
                                className="flex flex-col items-center text-center flex-1 relative group"
                            >
                                <span className="font-impact text-5xl lg:text-6xl gold-gradient-text mb-4 leading-none">
                                    {etapa.numero}
                                </span>
                                <div className="w-3 h-3 rounded-full bg-gold mb-4 shadow-[0_0_20px_rgba(200,169,110,0.5),0_0_40px_rgba(200,169,110,0.2)] group-hover:scale-150 transition-transform duration-300" />
                                <h3 className="font-sans font-semibold text-text-primary text-sm mb-1.5">
                                    {etapa.titulo}
                                </h3>
                                <p className="text-text-muted text-xs max-w-[150px] mb-6">
                                    {etapa.descricao}
                                </p>
                                {IconComponent && (
                                    <div className="w-14 h-14 rounded-xl flex items-center justify-center shadow-[0_0_30px_rgba(200,169,110,0.15)] border border-transparent transition-all duration-300 transform group-hover:-translate-y-1">
                                        <IconComponent className="text-gold" size={28} />
                                    </div>
                                )}
                            </motion.div>
                        )
                    })}
                </motion.div>

                {/* Mobile - Vertical Timeline */}
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="md:hidden space-y-0"
                >
                    {etapasPraticidade.map((etapa, idx) => {
                        const IconComponent = LucideIcons[etapa.icone as keyof typeof LucideIcons] as React.ElementType;
                        return (
                            <motion.div
                                key={idx}
                                variants={fadeUp}
                                className="flex gap-5 relative group"
                            >
                                {/* Line */}
                                <div className="flex flex-col items-center">
                                    <span className="font-impact text-3xl gold-gradient-text leading-none">
                                        {etapa.numero}
                                    </span>
                                    <div className="w-3 h-3 rounded-full bg-gold my-2 shadow-[0_0_15px_rgba(200,169,110,0.4)] z-10 group-hover:scale-150 transition-transform duration-300" />
                                    {idx < etapasPraticidade.length - 1 && (
                                        <div className="w-0.5 flex-1 bg-gradient-to-b from-gold/30 via-gold/10 to-gold/5" />
                                    )}
                                </div>

                                <div className="pb-10 flex flex-col items-start pt-1">
                                    <h3 className="font-sans font-semibold text-text-primary mb-1">
                                        {etapa.titulo}
                                    </h3>
                                    <p className="text-text-muted text-sm leading-relaxed mb-4">
                                        {etapa.descricao}
                                    </p>
                                    {IconComponent && (
                                        <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(200,169,110,0.1)] border border-transparent group-hover:border-gold/20 transition-all duration-300">
                                            <IconComponent className="text-gold" size={24} />
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        )
                    })}
                </motion.div>
            </div>
        </section>
    );
}
