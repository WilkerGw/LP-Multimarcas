"use client";

import React, { useState, memo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Gauge, MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import Badge from "./Badge";
import Button from "./Button";
import { cn, formatPrice } from "@/lib/utils";
import type { Veiculo } from "@/types";

function CardVeiculoComponent({ veiculo }: { veiculo: Veiculo }) {
    const [currentImage, setCurrentImage] = useState(0);

    const nextImage = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setCurrentImage((prev: number) => (prev + 1) % veiculo.imagens.length);
    };

    const prevImage = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setCurrentImage((prev: number) => (prev - 1 + veiculo.imagens.length) % veiculo.imagens.length);
    };

    return (
        <div
            className={cn(
                "group w-full h-full flex flex-col shrink-0 rounded-2xl overflow-hidden font-card",
                "bg-surface/80 backdrop-blur-sm border border-white/6",
                "transition-all duration-500",
                "hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(200,169,110,0.12)] hover:border-gold/30"
            )}
        >
            {/* Image Carousel */}
            <div className="relative w-full aspect-4/3 min-h-[180px] overflow-hidden group/carousel">
                <Image
                    src={veiculo.imagens[currentImage]}
                    alt={`${veiculo.marca} ${veiculo.modelo}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 300px, 320px"
                    priority={veiculo.id === 1 || String(veiculo.id) === "1"}
                />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex gap-1.5 z-10">
                    <Badge variant="dark">{veiculo.categoria}</Badge>
                </div>
                {veiculo.badges.includes("Garantia") && (
                    <div className="absolute top-3 right-3 z-10">
                        <Badge variant="gold">Garantia</Badge>
                    </div>
                )}

                {/* Navigation Arrows */}
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-2 z-20 opacity-100 md:opacity-0 md:group-hover/carousel:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <button
                        onClick={prevImage}
                        className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-gold hover:text-black hover:border-gold transition-all duration-200 pointer-events-auto cursor-pointer"
                        aria-label="Imagem anterior"
                    >
                        <ChevronLeft size={18} />
                    </button>
                    <button
                        onClick={nextImage}
                        className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-gold hover:text-black hover:border-gold transition-all duration-200 pointer-events-auto cursor-pointer"
                        aria-label="Próxima imagem"
                    >
                        <ChevronRight size={18} />
                    </button>
                </div>

                {/* Image Dots */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                    {veiculo.imagens.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setCurrentImage(idx);
                            }}
                            className={cn(
                                "w-1.5 h-1.5 rounded-full transition-all duration-200 cursor-pointer",
                                currentImage === idx ? "bg-gold w-4 shadow-[0_0_8px_rgba(200,169,110,0.5)]" : "bg-white/50 hover:bg-white/80"
                            )}
                        />
                    ))}
                </div>

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent" />
            </div>

            {/* Card Body */}
            <div className="flex-1 p-4 space-y-3 flex flex-col">
                <h3 className="font-sans font-semibold text-text-primary text-base leading-tight">
                    {veiculo.marca} {veiculo.modelo}
                    <span className="block text-xs text-text-muted font-normal mt-0.5">{veiculo.versao}</span>
                </h3>

                {/* Info Row */}
                <div className="flex items-center gap-3 text-xs text-text-muted">
                    <span className="inline-flex items-center gap-1">
                        <Calendar size={12} className="text-gold/50" />
                        {veiculo.ano}
                    </span>
                    <span className="inline-flex items-center gap-1">
                        <Gauge size={12} className="text-gold/50" />
                        {veiculo.cambio}
                    </span>
                    <span className="inline-flex items-center gap-1">
                        {(veiculo.km / 1000).toFixed(0)}k km
                    </span>
                </div>

                {/* Gold separator */}
                <div className="h-px bg-linear-to-r from-gold/20 via-gold/10 to-transparent" />

                {/* Pricing */}
                <div className="space-y-1">
                    <p className="text-xs text-text-muted">
                        ou {veiculo.parcelas}x de{" "}
                        <span className="text-text-primary font-medium">
                            {formatPrice(veiculo.valorParcela)}
                        </span>
                    </p>
                    <p className="text-xs text-text-muted">
                        Entrada: {formatPrice(veiculo.entrada)}
                    </p>
                    <p className="font-impact text-3xl text-gold leading-none tracking-wide">
                        {formatPrice(veiculo.preco)}
                    </p>
                </div>

                {/* Location */}
                <p className="inline-flex items-center gap-1 text-xs text-text-muted">
                    <MapPin size={12} className="text-gold/50" />
                    {veiculo.cidade}, {veiculo.estado}
                </p>

                <div className="mt-auto pt-2">
                    <Link href={`/veiculos/${veiculo.id}`} passHref>
                        <Button variant="outline" fullWidth size="sm">
                            Ver Detalhes
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}

const CardVeiculo = memo(CardVeiculoComponent);
export default CardVeiculo;
