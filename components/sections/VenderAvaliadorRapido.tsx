"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Search } from "lucide-react";
import Button from "@/components/ui/Button";

interface VenderAvaliadorRapidoProps {
    onEvaluate?: () => void;
}

export default function VenderAvaliadorRapido({ onEvaluate }: VenderAvaliadorRapidoProps) {
    return (
        <section className="py-20 bg-black relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 md:px-6">
                <div className="bg-surface rounded-3xl overflow-hidden border border-white/5 relative group">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        {/* Text & Input */}
                        <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center relative z-10">
                            <span className="text-gold/60 text-xs font-semibold tracking-widest uppercase mb-4 block">Avaliação Relâmpago</span>
                            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                                Aqui é você quem <span className="gold-gradient-text">ganha na venda</span> do seu veículo
                            </h2>
                            <p className="text-text-muted text-lg mb-10 max-w-lg">
                                Tenha acesso à melhor experiência de avaliação de mercado com confiança e garantia. Avalie seu veículo agora mesmo!
                            </p>

                            <div className="flex flex-col sm:flex-row gap-3 max-w-md w-full">
                                <div className="relative flex-1">
                                    <input
                                        type="text"
                                        placeholder="Ex: GEW9467"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-gold/50 transition-all duration-300 placeholder:text-text-muted"
                                    />
                                </div>
                                <Button className="px-8 whitespace-nowrap" onClick={onEvaluate}>
                                    Avalie meu veículo
                                </Button>
                            </div>
                        </div>

                        {/* Image side */}
                        <div className="relative h-[300px] lg:h-auto overflow-hidden">
                            <Image
                                src="/images/profissional.webp"
                                alt="Proprietária feliz"
                                fill
                                className="object-cover object-center group-hover:scale-105 transition-transform duration-1000"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-surface lg:from-surface via-transparent to-transparent hidden lg:block" />
                            <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/60 to-transparent lg:hidden" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
