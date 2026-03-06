"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { veiculos } from "@/data/mock";
import CardVeiculo from "@/components/ui/CardVeiculo";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Destaques() {
    const [activeIndex, setActiveIndex] = useState(0);
    const ref = useRef<HTMLDivElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    useEffect(() => {
        const handleScroll = () => {
            if (!scrollRef.current) return;
            const { scrollLeft } = scrollRef.current;
            const firstChild = scrollRef.current.firstElementChild?.firstElementChild as HTMLElement;
            if (firstChild) {
                const itemWidth = firstChild.offsetWidth + 20; // width + gap
                const index = Math.round(scrollLeft / itemWidth);
                setActiveIndex(index);
            }
        };

        const currentRef = scrollRef.current;
        if (currentRef) {
            currentRef.addEventListener("scroll", handleScroll);
        }
        return () => {
            if (currentRef) {
                currentRef.removeEventListener("scroll", handleScroll);
            }
        };
    }, []);

    const scroll = (direction: "left" | "right") => {
        if (!scrollRef.current) return;
        const { scrollLeft, clientWidth } = scrollRef.current;
        const scrollTo = direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
        scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    };

    const scrollToItem = (index: number) => {
        if (!scrollRef.current) return;
        const firstChild = scrollRef.current.firstElementChild?.firstElementChild as HTMLElement;
        if (firstChild) {
            const itemWidth = firstChild.offsetWidth + 20;
            scrollRef.current.scrollTo({ left: index * itemWidth, behavior: "smooth" });
        }
    };

    return (
        <section id="destaques" className="py-20 bg-primary relative section-radial scroll-mt-24">
            <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-10"
                >
                    <Badge variant="gold" className="mb-4">Coleção Premium</Badge>
                    <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
                        Veículos em <span className="gold-gradient-text">Destaque</span>
                    </h2>
                    <p className="text-text-muted text-lg max-w-lg mx-auto">
                        Os melhores seminovos selecionados para você
                    </p>
                </motion.div>

                <div className="relative group/section">
                    {/* Desktop Arrows - Only visible on lg screens */}
                    <button
                        onClick={() => scroll("left")}
                        className="absolute -left-4 lg:-left-12 top-1/2 -translate-y-1/2 w-10 h-10 lg:w-12 lg:h-12 rounded-full border border-gold/20 bg-primary/50 backdrop-blur-sm hidden lg:flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all duration-300 z-20 cursor-pointer"
                        aria-label="Anterior"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <button
                        onClick={() => scroll("right")}
                        className="absolute -right-4 lg:-right-12 top-1/2 -translate-y-1/2 w-10 h-10 lg:w-12 lg:h-12 rounded-full border border-gold/20 bg-primary/50 backdrop-blur-sm hidden lg:flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all duration-300 z-20 cursor-pointer"
                        aria-label="Próximo"
                    >
                        <ChevronRight size={24} />
                    </button>

                    <div
                        ref={scrollRef}
                        className="flex gap-5 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4 -mx-4 px-4 scroll-smooth"
                    >
                        {veiculos.slice(0, 8).map((veiculo) => (
                            <div key={veiculo.id} className="snap-start shrink-0 w-[280px] md:w-[320px]">
                                <CardVeiculo veiculo={veiculo} />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Dots + View All */}
                <div className="flex flex-col items-center gap-5 mt-8">
                    <div className="flex justify-center gap-1.5">
                        {veiculos.slice(0, 8).map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => scrollToItem(idx)}
                                className={cn(
                                    "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                                    activeIndex === idx ? "bg-gold w-6 shadow-[0_0_8px_rgba(200,169,110,0.4)]" : "bg-gold/20 w-1.5 hover:bg-gold/40"
                                )}
                                aria-label={`Ir para veículo ${idx + 1}`}
                            />
                        ))}
                    </div>
                    <Link href="/veiculos" passHref>
                        <Button variant="outline" size="sm">
                            Ver Todos os Veículos
                            <ArrowRight size={16} />
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
