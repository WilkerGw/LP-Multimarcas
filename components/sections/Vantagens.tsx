"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { staggerContainer } from "@/lib/animations";
import { vantagens } from "@/data/mock";
import CardVantagem from "@/components/ui/CardVantagem";

export default function Vantagens() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section className="py-20 bg-primary relative section-radial overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <span className="text-gold/60 text-xs font-semibold tracking-[0.2em] uppercase block mb-3">Diferenciais</span>
                    <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
                        Por que escolher a <span className="gold-gradient-text">Semi-Novos</span>?
                    </h2>
                    <p className="text-text-muted text-lg max-w-lg mx-auto">
                        Vantagens exclusivas que fazem a diferença
                    </p>
                </motion.div>

                <motion.div
                    ref={ref}
                    variants={staggerContainer}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
                >
                    {vantagens.map((vantagem, idx) => (
                        <CardVantagem key={vantagem.id} vantagem={vantagem} index={idx} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
