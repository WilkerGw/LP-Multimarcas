"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    Calendar, Gauge, MapPin, CheckCircle, Car,
    ArrowLeft, MessageSquare, Phone, ChevronLeft, ChevronRight, Share2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { cn, formatPrice } from "@/lib/utils";
import type { Veiculo } from "@/types";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";
import SectionNavigator from "@/components/ui/SectionNavigator";

export default function VeiculoDetailClient({ veiculo }: { veiculo: Veiculo }) {
    const [currentImage, setCurrentImage] = useState(0);

    const nextImage = () => setCurrentImage(c => (c + 1) % veiculo.imagens.length);
    const prevImage = () => setCurrentImage(c => (c - 1 + veiculo.imagens.length) % veiculo.imagens.length);

    const whatsAppMessage = encodeURIComponent(`Olá! Vi o anúncio do ${veiculo.marca} ${veiculo.modelo} (${veiculo.ano}) no site e gostaria de mais informações.`);

    return (
        <>
            <Header />
            <main className="min-h-screen bg-primary pt-28 pb-20 font-sans">
                <div className="max-w-7xl mx-auto px-4 md:px-6">

                    {/* Back button and breadcrumb */}
                    <div className="mb-6 flex items-center justify-between">
                        <Link href="/veiculos" className="inline-flex items-center gap-2 text-text-muted hover:text-white transition-colors">
                            <ArrowLeft size={20} />
                            <span>Voltar para o estoque</span>
                        </Link>

                        <button className="inline-flex items-center gap-2 text-text-muted hover:text-white transition-colors">
                            <Share2 size={18} />
                            <span className="hidden sm:inline">Compartilhar</span>
                        </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                        {/* Left Column - Gallery & Description */}
                        <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-8">

                            {/* Title Section (Mobile/Tablet generally groups this above gallery, but grid handles it nicely) */}
                            <div className="lg:hidden flex flex-col gap-2">
                                <div className="flex flex-wrap gap-2 mb-2">
                                    <Badge variant="dark">{veiculo.categoria}</Badge>
                                    {veiculo.badges.includes("Garantia") && <Badge variant="gold">Garantia</Badge>}
                                    {veiculo.badges.filter(b => b !== "Garantia" && b !== veiculo.categoria).map((badge, idx) => (
                                        <Badge key={idx} variant="outline" className="text-white border-white/20">{badge}</Badge>
                                    ))}
                                </div>
                                <h1 className="font-display text-3xl md:text-4xl font-bold">
                                    {veiculo.marca} <span className="text-white">{veiculo.modelo}</span>
                                </h1>
                                <p className="text-lg text-text-muted">{veiculo.versao}</p>
                            </div>

                            {/* Image Gallery */}
                            <div className="flex flex-col gap-4">
                                {/* Main Image */}
                                <div className="relative aspect-16/10 md:aspect-video w-full rounded-2xl overflow-hidden bg-surface group">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={currentImage}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="absolute inset-0"
                                        >
                                            <Image
                                                src={veiculo.imagens[currentImage]}
                                                alt={`${veiculo.marca} ${veiculo.modelo}`}
                                                fill
                                                className="object-cover"
                                                sizes="(max-width: 1024px) 100vw, 66vw"
                                                priority
                                            />
                                        </motion.div>
                                    </AnimatePresence>

                                    {/* Controls */}
                                    <div className="absolute inset-0 flex items-center justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={prevImage}
                                            className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-gold hover:text-black hover:border-gold transition-colors"
                                        >
                                            <ChevronLeft size={20} />
                                        </button>
                                        <button
                                            onClick={nextImage}
                                            className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-gold hover:text-black hover:border-gold transition-colors"
                                        >
                                            <ChevronRight size={20} />
                                        </button>
                                    </div>
                                </div>

                                {/* Thumbnails */}
                                <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-8 gap-3">
                                    {veiculo.imagens.map((img, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setCurrentImage(idx)}
                                            className={cn(
                                                "relative aspect-square w-full rounded-xl overflow-hidden border-2 transition-all",
                                                currentImage === idx ? "border-gold opacity-100 shadow-[0_0_15px_rgba(200,169,110,0.3)]" : "border-transparent opacity-60 hover:opacity-100"
                                            )}
                                        >
                                            <Image
                                                src={img}
                                                alt={`Thumbnail ${idx + 1}`}
                                                fill
                                                className="object-cover"
                                                sizes="80px"
                                            />
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Specs Overview */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="p-4 rounded-2xl bg-surface/50 border border-white/5 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-gold border border-white/5">
                                        <Calendar size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-text-muted mb-0.5">Ano/Modelo</p>
                                        <p className="font-semibold text-white">{veiculo.ano}</p>
                                    </div>
                                </div>
                                <div className="p-4 rounded-2xl bg-surface/50 border border-white/5 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-gold border border-white/5">
                                        <Gauge size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-text-muted mb-0.5">Quilometragem</p>
                                        <p className="font-semibold text-white">{(veiculo.km / 1000).toFixed(0)}k km</p>
                                    </div>
                                </div>
                                <div className="p-4 rounded-2xl bg-surface/50 border border-white/5 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-gold border border-white/5">
                                        <Car size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-text-muted mb-0.5">Câmbio</p>
                                        <p className="font-semibold text-white">{veiculo.cambio}</p>
                                    </div>
                                </div>
                                <div className="p-4 rounded-2xl bg-surface/50 border border-white/5 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-gold border border-white/5">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-text-muted mb-0.5">Localização</p>
                                        <p className="font-semibold text-white text-sm">{veiculo.cidade}, {veiculo.estado}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Description (Mocked) */}
                            <div className="p-6 md:p-8 rounded-2xl bg-surface/50 border border-white/5 space-y-6">
                                <h3 className="text-xl font-bold font-display">Sobre este veículo</h3>
                                <div className="space-y-4 text-text-muted leading-relaxed">
                                    <p>
                                        Veículo em excelente estado de conservação. Único dono, com todas as revisões realizadas em concessionária.
                                        Possui manual do proprietário e chave reserva.
                                    </p>
                                    <p>
                                        Equipado com pacote conforto e tecnologia avançada, proporcionando uma experiência de direção premium.
                                        Laudo cautelar aprovado e garantia estendida disponível.
                                    </p>
                                </div>

                                {/* Features list */}
                                <div className="pt-6 border-t border-white/10">
                                    <h4 className="text-lg font-bold font-display mb-4">Principais Opcionais</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {["Ar-condicionado Digital", "Direção Elétrica", "Bancos em Couro", "Central Multimídia", "Sensor de Estacionamento", "Câmera de Ré", "Rodas de Liga Leve", "Controle de Tração e Estabilidade"].map((item, idx) => (
                                            <div key={idx} className="flex items-center gap-2 text-text-muted">
                                                <CheckCircle size={16} className="text-gold shrink-0" />
                                                <span>{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                        </div>

                        {/* Right Column - Pricing & CTA */}
                        <div className="lg:col-span-5 xl:col-span-4 sticky top-32 flex flex-col gap-6">

                            {/* Title Section (Desktop) */}
                            <div className="hidden lg:flex flex-col gap-2">
                                <div className="flex flex-wrap gap-2 mb-2">
                                    <Badge variant="dark">{veiculo.categoria}</Badge>
                                    {veiculo.badges.includes("Garantia") && <Badge variant="gold">Garantia</Badge>}
                                    {veiculo.badges.filter(b => b !== "Garantia" && b !== veiculo.categoria).map((badge, idx) => (
                                        <Badge key={idx} variant="outline" className="text-white border-white/20">{badge}</Badge>
                                    ))}
                                </div>
                                <h1 className="font-display text-4xl font-bold">
                                    {veiculo.marca} <span className="text-white">{veiculo.modelo}</span>
                                </h1>
                                <p className="text-lg text-text-muted">{veiculo.versao}</p>
                            </div>

                            {/* Pricing Box */}
                            <div className="p-6 md:p-8 rounded-3xl bg-surface border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.5)] flex flex-col relative overflow-hidden">
                                {/* Decorative element */}
                                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-bl-full blur-2xl pointer-events-none" />

                                <p className="text-text-muted mb-2 font-medium">Preço à vista</p>
                                <h2 className="font-impact text-5xl md:text-6xl text-gold mb-6 tracking-wide drop-shadow-[0_2px_10px_rgba(200,169,110,0.2)]">
                                    {formatPrice(veiculo.preco)}
                                </h2>

                                <div className="p-4 rounded-xl bg-primary/80 border border-white/5 space-y-3 mb-8">
                                    <p className="text-sm font-semibold flex items-center justify-between border-b border-white/5 pb-3">
                                        <span className="text-text-muted">Opção de Financiamento</span>
                                        <Badge variant="dark" className="text-xs">Exclusivo</Badge>
                                    </p>
                                    <div className="flex justify-between items-center pt-1">
                                        <span className="text-text-muted text-sm">Entrada</span>
                                        <span className="font-medium">{formatPrice(veiculo.entrada)}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-text-muted text-sm">Parcelas (Fixas)</span>
                                        <span className="font-semibold text-gold">{veiculo.parcelas}x de {formatPrice(veiculo.valorParcela)}</span>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-3">
                                    <Button
                                        className="w-full h-14 text-base"
                                        onClick={() => window.open(`https://wa.me/5511999999999?text=${whatsAppMessage}`)}
                                    >
                                        <MessageSquare size={20} />
                                        Negociar pelo WhatsApp
                                    </Button>
                                    <Button variant="outline" className="w-full h-14 text-base bg-transparent">
                                        <Phone size={20} />
                                        Agendar Test Drive
                                    </Button>
                                </div>

                                <div className="mt-8 flex items-center justify-center gap-6 pt-6 border-t border-white/5 text-sm">
                                    <div className="flex items-center gap-2 text-text-muted">
                                        <CheckCircle size={16} className="text-green-500" />
                                        <span>Vistoria Cautelar</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-text-muted">
                                        <CheckCircle size={16} className="text-green-500" />
                                        <span>Pronta Entrega</span>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </main>
            <Footer />
            <CustomCursor />
            <SectionNavigator />
        </>
    );
}
