"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { fadeUp, slideFromRight } from "@/lib/animations";
import { useCountUp } from "@/hooks/useCountUp";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { ArrowRight, CheckCircle, Award } from "lucide-react";

export default function Qualidade() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-20px" });
    const count = useCountUp(140, 2000, 0, isInView);

    return (
        <section id="qualidade" className="py-20 pt-28 md:pt-20 bg-primary overflow-hidden relative scroll-mt-24">
            {/* Subtle background pattern */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] aspect-square bg-radial-[ellipse] from-gold/[0.03] to-transparent" />
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
                <div ref={ref} className="flex flex-col lg:flex-row items-center gap-10 md:gap-16">
                    {/* Left Column - 60% */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        className="flex-1 lg:max-w-[60%]"
                    >
                        <Badge variant="gold" className="mb-5">Inspeção Rigorosa</Badge>

                        <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight mb-6">
                            Qualidade que
                            <br />
                            <span className="gold-gradient-text">você pode sentir</span>
                        </h2>

                        <p className="text-text-muted text-base leading-relaxed mb-8 max-w-lg">
                            Todos os nossos veículos seminovos são cuidadosamente selecionados e
                            submetidos a uma rigorosa inspeção de mais de 140 itens. Garantimos
                            qualidade, procedência e excelência para que você dirija com total
                            confiança.
                        </p>

                        {/* Counter */}
                        <div className="flex items-center gap-4 mb-8">
                            <span className="font-impact text-6xl md:text-8xl gold-gradient-text leading-none shrink-0">
                                {count}+
                            </span>
                            <span className="text-text-muted text-xs md:text-sm leading-tight">
                                itens<br />inspecionados
                            </span>
                        </div>

                        <Button size="lg">
                            Conhecer nosso processo
                            <ArrowRight size={18} />
                        </Button>
                    </motion.div>

                    {/* Right Column - 40% */}
                    <motion.div
                        variants={slideFromRight}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        className="w-full lg:w-[40%] relative"
                    >
                        {/* Gold frame border */}
                        <div className="absolute -inset-2 rounded-2xl  pointer-events-none" />

                        <div
                            className="relative aspect-[3/4] rounded-2xl overflow-hidden"
                        >
                            <Image
                                src="/images/inspecao.webp"
                                alt="Inspeção veicular"
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 100vw, 40vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
                        </div>

                        {/* Floating badges around image */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: 0.8 }}
                            className="absolute -right-3 top-[20%] glass-card rounded-xl px-4 py-3 flex items-center gap-2.5"
                        >
                            <CheckCircle size={18} className="text-green-400" />
                            <div>
                                <p className="text-xs font-semibold text-text-primary">Aprovado</p>
                                <p className="text-[10px] text-text-muted">Inspeção Completa</p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: 1 }}
                            className="absolute -left-3 bottom-[25%] glass-card rounded-xl px-4 py-3 flex items-center gap-2.5"
                        >
                            <Award size={18} className="text-gold" />
                            <div>
                                <p className="text-xs font-semibold text-text-primary">Garantia</p>
                                <p className="text-[10px] text-text-muted">12 meses incluso</p>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
