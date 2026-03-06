"use client";

import { memo } from "react";
import Image from "next/image";
import { Star, Quote } from "lucide-react";
import type { Depoimento } from "@/types";

function CardDepoimentoComponent({ depoimento }: { depoimento: Depoimento }) {
    return (
        <div className="w-full max-w-2xl mx-auto glass-card rounded-2xl p-6 md:p-8 relative overflow-hidden">
            {/* Decorative quote SVG */}
            <div className="absolute top-4 left-6 opacity-[0.06]">
                <Quote size={80} className="text-gold" />
            </div>

            {/* Gold left accent */}
            <div className="absolute top-6 bottom-6 left-0 w-[3px] rounded-full bg-gradient-to-b from-gold/60 via-gold/30 to-transparent" />

            {/* Header */}
            <div className="flex items-center gap-4 mb-5 relative z-10">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-gold/30 flex-shrink-0 shadow-[0_0_15px_rgba(200,169,110,0.15)]">
                    <Image
                        src={depoimento.foto}
                        alt={depoimento.nome}
                        fill
                        className="object-cover"
                        sizes="56px"
                    />
                </div>
                <div className="flex-1">
                    <h4 className="font-sans font-semibold text-text-primary">{depoimento.nome}</h4>
                    <p className="text-xs text-text-muted">{depoimento.cidade}</p>
                </div>
                <div className="flex gap-0.5">
                    {Array.from({ length: depoimento.estrelas }).map((_, i) => (
                        <Star key={i} size={16} className="fill-gold text-gold drop-shadow-[0_0_4px_rgba(200,169,110,0.4)]" />
                    ))}
                </div>
            </div>

            {/* Text */}
            <p className="text-text-muted italic text-sm leading-relaxed mb-5 relative z-10 pl-1">
                &ldquo;{depoimento.texto}&rdquo;
            </p>

            {/* Photos */}
            <div className="grid grid-cols-2 gap-3 relative z-10">
                {depoimento.fotosComCarro.map((foto, idx) => (
                    <div key={idx} className="relative aspect-video rounded-xl overflow-hidden border border-white/5">
                        <Image
                            src={foto}
                            alt={`Foto de ${depoimento.nome} com o carro`}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 50vw, 320px"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}

const CardDepoimento = memo(CardDepoimentoComponent);
export default CardDepoimento;
