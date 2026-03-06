"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { etapasVenda } from "@/data/mock";
import { staggerContainer, fadeUp } from "@/lib/animations";
import * as LucideIcons from "lucide-react";

export default function VenderPassos() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section className="py-24 bg-surface relative overflow-hidden border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <span className="text-gold/60 text-xs font-semibold tracking-[0.2em] uppercase block mb-3">Como funciona</span>
                    <h2 className="font-display text-3xl md:text-5xl font-bold mb-3 text-white">
                        Apenas <span className="gold-gradient-text">3 passos</span> para vender seu carro
                    </h2>
                </motion.div>

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="relative grid grid-cols-1 md:grid-cols-3 gap-12"
                >
                    {/* Connecting line (Desktop) */}
                    <div className="absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent hidden md:block" />

                    {etapasVenda.map((etapa, idx) => {
                        const IconComponent = LucideIcons[etapa.icone as keyof typeof LucideIcons] as React.ElementType;
                        return (
                            <motion.div
                                key={idx}
                                variants={fadeUp}
                                className="flex flex-col items-center text-center relative z-10 group"
                            >
                                {/* Number and Circle */}
                                <div className="relative mb-8">
                                    <div className="w-24 h-24 rounded-full bg-black border border-gold/20 flex items-center justify-center group-hover:border-gold/50 transition-all duration-500 shadow-[0_0_30px_rgba(200,169,110,0.1)]">
                                        <span className="font-display text-4xl font-bold text-gold opacity-50 absolute -top-2 -left-2 select-none">
                                            {etapa.numero}
                                        </span>
                                        {IconComponent && <IconComponent className="text-gold group-hover:scale-110 transition-transform duration-500" size={32} />}
                                    </div>
                                    <div className="absolute -inset-2 bg-gold/5 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </div>

                                <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-gold transition-colors duration-300">
                                    {etapa.titulo}
                                </h3>
                                <p className="text-text-muted text-base leading-relaxed max-w-[280px]">
                                    {etapa.descricao}
                                </p>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
