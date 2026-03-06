"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import CardDepoimento from "@/components/ui/CardDepoimento";
import Badge from "@/components/ui/Badge";
import { depoimentos } from "@/data/mock";
import { cn } from "@/lib/utils";

export default function Depoimentos() {
    const [current, setCurrent] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const next = useCallback(() => {
        setCurrent((prev) => (prev + 1) % depoimentos.length);
    }, []);

    const prev = useCallback(() => {
        setCurrent((prev) => (prev - 1 + depoimentos.length) % depoimentos.length);
    }, []);

    useEffect(() => {
        if (isPaused) return;
        const timer = setInterval(next, 6000);
        return () => clearInterval(timer);
    }, [isPaused, next]);

    return (
        <section className="py-20 bg-primary relative section-glow-top overflow-hidden">
            {/* Decorative large quote in background */}
            <div className="absolute top-10 left-1/2 -translate-x-1/2 opacity-[0.02] pointer-events-none">
                <Quote size={300} className="text-gold" />
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <Badge variant="gold" className="mb-4">Depoimentos</Badge>
                    <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
                        O que nossos <span className="gold-gradient-text">clientes</span> dizem
                    </h2>
                    <p className="text-text-muted text-lg">
                        Histórias reais de quem já viveu a experiência Semi-Novos
                    </p>
                </motion.div>

                <div
                    className="relative"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    {/* Arrows */}
                    <button
                        onClick={prev}
                        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 rounded-full glass-card items-center justify-center text-text-muted hover:text-gold hover:border-gold/30 hover:shadow-[0_0_15px_rgba(200,169,110,0.1)] transition-all duration-300 cursor-pointer hidden md:inline-flex"
                        aria-label="Depoimento anterior"
                    >
                        <ChevronLeft size={18} />
                    </button>
                    <button
                        onClick={next}
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 rounded-full glass-card items-center justify-center text-text-muted hover:text-gold hover:border-gold/30 hover:shadow-[0_0_15px_rgba(200,169,110,0.1)] transition-all duration-300 cursor-pointer hidden md:inline-flex"
                        aria-label="Próximo depoimento"
                    >
                        <ChevronRight size={18} />
                    </button>

                    {/* Card */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current}
                            initial={{ opacity: 0, x: 50, filter: "blur(4px)" }}
                            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                            exit={{ opacity: 0, x: -50, filter: "blur(4px)" }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <CardDepoimento depoimento={depoimentos[current]} />
                        </motion.div>
                    </AnimatePresence>

                    {/* Dots */}
                    <div className="flex justify-center gap-2 mt-8">
                        {depoimentos.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrent(idx)}
                                className={cn(
                                    "h-2 rounded-full transition-all duration-300 cursor-pointer",
                                    current === idx ? "bg-gold w-6 shadow-[0_0_10px_rgba(200,169,110,0.4)]" : "bg-white/20 w-2 hover:bg-white/40"
                                )}
                                aria-label={`Ver depoimento ${idx + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
