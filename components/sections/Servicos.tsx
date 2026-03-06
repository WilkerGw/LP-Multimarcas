"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { staggerContainer, fadeUp } from "@/lib/animations";
import { servicos } from "@/data/mock";
import * as LucideIcons from "lucide-react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type LucideIconName = keyof typeof LucideIcons;

export default function Servicos() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const getBentoClasses = (index: number) => {
        // Creates a beautiful asymmetrical bento grid for exactly 4 items
        // Row 1 on LG: [ Item 0 (span 2) ] [ Item 1 (span 1) ]
        // Row 2 on LG: [ Item 2 (span 1) ] [ Item 3 (span 2) ]
        switch (index) {
            case 0:
                return "md:col-span-2 lg:col-span-2 min-h-[200px] lg:min-h-[220px]";
            case 1:
                return "md:col-span-1 lg:col-span-1 min-h-[200px] lg:min-h-[220px]";
            case 2:
                return "md:col-span-1 lg:col-span-1 min-h-[200px] lg:min-h-[220px]";
            case 3:
                return "md:col-span-2 lg:col-span-2 min-h-[200px] lg:min-h-[220px]";
            default:
                return "col-span-1 min-h-[240px]";
        }
    };

    return (
        <section id="servicos" className="py-10 bg-surface relative scroll-mt-24 overflow-hidden border-t border-white/5">
            {/* Background elements for depth */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[120px] opacity-50 pointer-events-none -translate-y-1/2 translate-x-1/3" />

            <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8"
                >
                    <div className="max-w-2xl">
                        <span className="text-gold flex items-center gap-2 text-xs md:text-sm font-semibold tracking-wider uppercase mb-2">
                            <span className="w-8 h-px bg-gold"></span>
                            Soluções Premium
                        </span>
                        <h2 className="font-display text-4xl md:text-5xl lg:text-4xl font-bold">
                            Nossos <span className="gold-gradient-text">Serviços</span>
                        </h2>
                        <p className="text-text-muted mt-2 text-sm md:text-base max-w-xl">
                            Além de veículos excepcionais, oferecemos um ecossistema completo de soluções para garantir sua tranquilidade.
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    ref={ref}
                    variants={staggerContainer}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {servicos.map((servico, index) => {
                        const IconComponent = LucideIcons[servico.icone as LucideIconName] as React.ComponentType<{ size?: number; className?: string }>;
                        const isLargeCard = index === 0 || index === 3;

                        return (
                            <motion.div
                                key={servico.id}
                                variants={fadeUp}
                                className={cn(
                                    "group relative rounded-3xl overflow-hidden cursor-pointer border border-white/5 hover:border-gold/30 transition-all duration-700 bg-black",
                                    getBentoClasses(index)
                                )}
                            >
                                <Image
                                    src={servico.imagem}
                                    alt={servico.titulo}
                                    fill
                                    className="object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                                    sizes={isLargeCard ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 1024px) 50vw, 33vw"}
                                />

                                {/* Refined Multi-layer overlay */}
                                <div className="absolute inset-0 bg-linear-to-b from-black/10 via-black/40 to-black/90 transition-opacity duration-700 group-hover:opacity-90" />
                                <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 mix-blend-overlay" />

                                {/* Glassmorphism content area */}
                                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 lg:p-10 flex flex-col justify-end h-full">
                                    <div className="relative z-10 transform transition-transform duration-500 ease-out group-hover:-translate-y-2">

                                        {/* Icon Box */}
                                        <div className="w-10 h-10 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 group-hover:border-gold/40 group-hover:shadow-[0_0_30px_rgba(200,169,110,0.3)] transition-all duration-500">
                                            {IconComponent && <IconComponent size={20} className="text-gold" />}
                                        </div>

                                        {/* Text Content */}
                                        <h3 className={cn(
                                            "font-display font-bold text-white mb-1 transition-colors duration-300",
                                            isLargeCard ? "text-2xl lg:text-3xl" : "text-xl"
                                        )}>
                                            {servico.titulo}
                                        </h3>

                                        <p className={cn(
                                            "text-text-muted transition-colors duration-300 group-hover:text-gray-300",
                                            isLargeCard ? "text-base max-w-md" : "text-xs md:text-sm"
                                        )}>
                                            {servico.subtitulo}
                                        </p>

                                        {/* Hover CTA */}
                                        <div className="mt-4 flex items-center gap-2 overflow-hidden">
                                            <span className="text-gold font-medium uppercase tracking-wider text-xs translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                                Explorar Serviço
                                            </span>
                                            <ArrowRight
                                                size={16}
                                                className="text-gold translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-75 transform group-hover:translate-x-1"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
