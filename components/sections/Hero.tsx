"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Car, Star, Clock } from "lucide-react";
import { heroSlides } from "@/data/mock";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import SearchBar from "@/components/ui/SearchBar";
import { cn } from "@/lib/utils";

const stats = [
    { icon: Car, value: "500+", label: "Veículos" },
    { icon: Clock, value: "50+", label: "Anos" },
    { icon: Star, value: "4.9", label: "Avaliação" },
];

export default function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = useCallback(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, []);

    const prevSlide = useCallback(() => {
        setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    }, []);

    useEffect(() => {
        const timer = setInterval(nextSlide, 5000);
        return () => clearInterval(timer);
    }, [nextSlide]);

    const slide = heroSlides[currentSlide];

    return (
        <section className="relative min-h-[600px] h-svh md:h-screen w-full">
            {/* Slides container with overflow-hidden */}
            <div className="absolute inset-0 overflow-hidden">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={slide.id}
                        initial={{ opacity: 0, scale: 1.08 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0"
                    >
                        <Image
                            src={slide.imagem}
                            alt={slide.titulo}
                            fill
                            className="object-cover"
                            priority={currentSlide === 0}
                            sizes="100vw"
                        />
                        {/* Multi-layer overlay for depth */}
                        <div className="absolute inset-0 lg:bg-gradient-to-r bg-gradient-to-b from-black/90 via-black/60 to-black/30" />
                        <div className="absolute inset-0 lg:bg-gradient-to-t bg-gradient-to-b from-black/70 via-transparent to-black/10" />
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex items-start pt-30">
                <div className="max-w-7xl mx-auto px-4 md:px-6 w-full">
                    <div className="max-w-xl">
                        <motion.div
                            key={`badge-${slide.id}`}
                            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ delay: 0.2 }}
                        >
                            <Badge variant="gold" className="mb-4">{slide.badge}</Badge>
                        </motion.div>

                        <motion.h1
                            key={`title-${slide.id}`}
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                            className="font-display text-3xl md:text-6xl lg:text-5xl font-bold text-text-primary leading-[1.1] mb-4"
                        >
                            {slide.titulo}
                        </motion.h1>

                        <motion.p
                            key={`sub-${slide.id}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.45 }}
                            className="text-text-muted text-base md:text-xl mb-8 font-sans"
                        >
                            {slide.subtitulo}
                        </motion.p>

                        <motion.div
                            key={`cta-${slide.id}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.55 }}
                            className="flex flex-col items-start gap-8"
                        >
                            <Button size="lg">Ver Ofertas</Button>

                            {/* Desktop Dots */}
                            <div className="hidden lg:flex items-center gap-3">
                                {heroSlides.map((_, idx) => (
                                    <button
                                        key={`desktop-dot-${idx}`}
                                        onClick={() => setCurrentSlide(idx)}
                                        className={cn(
                                            "h-2 rounded-full transition-all duration-300 cursor-pointer",
                                            currentSlide === idx ? "bg-gold w-8 shadow-[0_0_10px_rgba(200,169,110,0.4)]" : "bg-white/30 w-2 hover:bg-white/50"
                                        )}
                                        aria-label={`Ir para slide ${idx + 1}`}
                                    />
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="absolute bottom-28 md:bottom-32 left-1/2 -translate-x-1/2 z-20 w-[calc(100%-2rem)] lg:max-w-max"
            >
                <div className="glass-card rounded-2xl px-4 py-2.5 md:px-5 md:py-3 flex items-center justify-center gap-4 md:gap-5 overflow-x-auto no-scrollbar lg:mb-5">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="flex items-center gap-2.5 shrink-0">
                            <stat.icon size={16} className="text-gold shadow-sm" />
                            <div>
                                <p className="font-impact text-lg md:text-xl text-gold leading-none tracking-wide">{stat.value}</p>
                                <p className="text-[9px] md:text-[10px] text-text-muted">{stat.label}</p>
                            </div>
                            {idx < stats.length - 1 && (
                                <div className="w-px h-6 md:h-8 bg-gold/15 ml-3" />
                            )}
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* Arrows */}
            <button
                onClick={prevSlide}
                className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/30 backdrop-blur-md border border-white/10 hidden sm:flex items-center justify-center text-text-muted hover:text-gold hover:bg-black/50 hover:border-gold/20 transition-all duration-300 cursor-pointer"
                aria-label="Slide anterior"
            >
                <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
            </button>
            <button
                onClick={nextSlide}
                className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/30 backdrop-blur-md border border-white/10 hidden sm:flex items-center justify-center text-text-muted hover:text-gold hover:bg-black/50 hover:border-gold/20 transition-all duration-300 cursor-pointer"
                aria-label="Próximo slide"
            >
                <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
            </button>

            {/* Mobile/Tablet Dots */}
            <div className=" absolute bottom-20 left-0 right-0 z-20 flex justify-center gap-2 md:bottom-12 md:left-auto md:right-12 md:justify-end lg:hidden">
                {heroSlides.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentSlide(idx)}
                        className={cn(
                            "h-1.5 md:h-2 rounded-full transition-all duration-300 cursor-pointer",
                            currentSlide === idx ? "bg-gold w-6 md:w-8 shadow-[0_0_10px_rgba(200,169,110,0.4)]" : "bg-white/30 w-1.5 md:w-2 hover:bg-white/50"
                        )}
                        aria-label={`Ir para slide ${idx + 1}`}
                    />
                ))}
            </div>

            {/* Floating Search Bar - Desktop Only */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 translate-y-1/2 z-30 w-[95%] max-w-4xl px-4 hidden md:block overflow-hidden">
                <SearchBar />
            </div>
        </section>
    );
}
