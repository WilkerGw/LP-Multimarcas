"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { fadeUp, staggerContainer } from "@/lib/animations";

export default function VenderHero() {
    return (
        <section className="relative min-h-[90vh] flex items-center pt-24 pb-12 overflow-hidden bg-black">
            {/* Background Diagonal Stripes - Inspired by Primeiramao */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                <div
                    className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_100px,#C8A96E_100px,#C8A96E_101px)]"
                    style={{ backgroundSize: '200% 200%' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
            </div>

            {/* Glowing Orbs */}
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-gold/10 rounded-full blur-[120px] animate-pulse-gold pointer-events-none" />
            <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-gold/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                        className="max-w-xl"
                    >
                        <motion.span
                            variants={fadeUp}
                            className="text-gold font-semibold tracking-[0.3em] uppercase text-sm block mb-4"
                        >
                            Venda seu Veículo
                        </motion.span>

                        <motion.h1
                            variants={fadeUp}
                            className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6"
                        >
                            Avalie seu carro <br />
                            em apenas <br />
                            <span className="gold-gradient-text">30 segundos</span>
                        </motion.h1>

                        <motion.p
                            variants={fadeUp}
                            className="text-text-muted text-lg md:text-xl mb-10 leading-relaxed"
                        >
                            Aqui, você consegue avaliar seu veículo de forma rápida e escolher o próximo em Primeira Mão. Isso é tecnologia!
                        </motion.p>

                        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
                            <Button size="lg" className="px-10 h-14 text-lg">
                                Quero vender agora
                            </Button>
                        </motion.div>
                    </motion.div>

                    {/* Image / Mockup */}
                    <motion.div
                        initial={{ opacity: 0, x: 50, rotate: 5 }}
                        animate={{ opacity: 1, x: 0, rotate: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="relative hidden lg:block"
                    >
                        <div className="relative w-full aspect-square max-w-[500px] ml-auto">
                            {/* Decorative background for the image */}
                            <div className="absolute inset-0 bg-gold/5 rounded-3xl rotate-6 blur-2xl" />
                            <div className="absolute inset-0 bg-white/5 border border-white/10 rounded-3xl -rotate-3 backdrop-blur-sm" />

                            <div className="relative z-10 w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-gold/20">
                                <Image
                                    src="/images/mulher-troca.webp"
                                    alt="Avaliação Digital"
                                    fill
                                    className="object-cover rounded-2xl"
                                    priority
                                />
                            </div>

                            {/* Floating Stats or Badges */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -top-6 -right-6 bg-surface/90 backdrop-blur-md border border-gold/30 p-4 rounded-2xl shadow-xl z-20"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                                        <span className="text-gold font-bold">30s</span>
                                    </div>
                                    <div>
                                        <p className="text-[10px] uppercase tracking-wider text-text-muted">Tempo Médio</p>
                                        <p className="text-sm font-bold text-white">Avaliação Instantânea</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
