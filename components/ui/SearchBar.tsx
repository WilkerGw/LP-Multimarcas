"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Car, DollarSign } from "lucide-react";
import Button from "./Button";
import { cn } from "@/lib/utils";

const tabs = [
    { id: "comprar", label: "Quero Comprar", icon: Car },
    { id: "vender", label: "Quero Vender", icon: DollarSign },
    { id: "financiar", label: "Quero Financiar", icon: DollarSign },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function SearchBar({ className }: { className?: string }) {
    const [activeTab, setActiveTab] = useState<TabId>("comprar");

    return (
        <div
            className={cn(
                "glass-card-strong rounded-2xl shadow-[0_25px_80px_rgba(0,0,0,0.5)] overflow-hidden",
                className
            )}
        >
            {/* Tabs with animated indicator */}
            <div className="relative flex border-b border-white/5 overflow-x-auto no-scrollbar scroll-smooth">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                            "flex-1 px-4 py-4 text-sm font-medium transition-colors duration-200 cursor-pointer relative z-10",
                            activeTab === tab.id
                                ? "text-gold"
                                : "text-text-muted hover:text-text-primary"
                        )}
                    >
                        <span className="flex items-center justify-center gap-2">
                            <tab.icon size={15} />
                            {tab.label}
                        </span>
                    </button>
                ))}
                {/* Animated indicator bar */}
                <motion.div
                    className="absolute bottom-0 h-[2px] bg-gradient-to-r from-gold/50 via-gold to-gold/50"
                    layoutId="searchTabIndicator"
                    style={{
                        width: `${100 / tabs.length}%`,
                        left: `${(tabs.findIndex(t => t.id === activeTab) * 100) / tabs.length}%`,
                    }}
                    transition={{ type: "spring", damping: 30, stiffness: 400 }}
                />
            </div>

            {/* Tab Content */}
            <div className="p-4 md:p-6 pb-6 md:pb-8">
                {activeTab === "comprar" && (
                    <div className="flex flex-col md:flex-row gap-3 md:gap-4">
                        <select
                            className="flex-1 bg-white/[0.04] border border-white/10 rounded-xl px-4 pr-10 py-3 md:py-3.5 text-sm text-text-primary focus:border-gold/50 focus:outline-none focus:shadow-[0_0_10px_rgba(200,169,110,0.1)] transition-all duration-300 appearance-none cursor-pointer"
                            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23C8A96E' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center' }}
                        >
                            <option value="" className="bg-[#1a1a1a] text-white">Marca</option>
                            <option className="bg-[#1a1a1a] text-white">Toyota</option>
                            <option className="bg-[#1a1a1a] text-white">Honda</option>
                            <option className="bg-[#1a1a1a] text-white">Volkswagen</option>
                            <option className="bg-[#1a1a1a] text-white">Hyundai</option>
                            <option className="bg-[#1a1a1a] text-white">Fiat</option>
                            <option className="bg-[#1a1a1a] text-white">Chevrolet</option>
                            <option className="bg-[#1a1a1a] text-white">BMW</option>
                            <option className="bg-[#1a1a1a] text-white">Jeep</option>
                        </select>
                        <select
                            className="flex-1 bg-white/[0.04] border border-white/10 rounded-xl px-4 pr-10 py-3 md:py-3.5 text-sm text-text-primary focus:border-gold/50 focus:outline-none focus:shadow-[0_0_10px_rgba(200,169,110,0.1)] transition-all duration-300 appearance-none cursor-pointer"
                            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23C8A96E' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center' }}
                        >
                            <option value="" className="bg-[#1a1a1a] text-white">Modelo</option>
                        </select>
                        <select
                            className="flex-1 bg-white/[0.04] border border-white/10 rounded-xl px-4 pr-10 py-3 md:py-3.5 text-sm text-text-primary focus:border-gold/50 focus:outline-none focus:shadow-[0_0_10px_rgba(200,169,110,0.1)] transition-all duration-300 appearance-none cursor-pointer"
                            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23C8A96E' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center' }}
                        >
                            <option value="" className="bg-[#1a1a1a] text-white">Faixa de Preço</option>
                            <option className="bg-[#1a1a1a] text-white">Até R$ 50.000</option>
                            <option className="bg-[#1a1a1a] text-white">R$ 50.000 - R$ 100.000</option>
                            <option className="bg-[#1a1a1a] text-white">R$ 100.000 - R$ 150.000</option>
                            <option className="bg-[#1a1a1a] text-white">R$ 150.000 - R$ 200.000</option>
                            <option className="bg-[#1a1a1a] text-white">Acima de R$ 200.000</option>
                        </select>
                        <Button className="whitespace-nowrap mt-2 md:mt-0 py-3 md:py-3.5">
                            <Search size={16} />
                            Ver Ofertas
                        </Button>
                    </div>
                )}

                {activeTab === "vender" && (
                    <div className="flex flex-col md:flex-row gap-3 md:gap-4">
                        <input
                            type="text"
                            placeholder="Marca / Modelo"
                            className="flex-1 bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 md:py-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-gold/50 focus:outline-none focus:shadow-[0_0_10px_rgba(200,169,110,0.1)] transition-all duration-300"
                        />
                        <input
                            type="text"
                            placeholder="Ano"
                            className="w-full md:w-32 bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 md:py-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-gold/50 focus:outline-none focus:shadow-[0_0_10px_rgba(200,169,110,0.1)] transition-all duration-300"
                        />
                        <Button className="whitespace-nowrap mt-2 md:mt-0 py-3 md:py-3.5">Avaliação Gratuita</Button>
                    </div>
                )}

                {activeTab === "financiar" && (
                    <div className="flex flex-col md:flex-row gap-3 md:gap-4">
                        <input
                            type="text"
                            placeholder="Valor do veículo"
                            className="flex-1 bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 md:py-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-gold/50 focus:outline-none focus:shadow-[0_0_10px_rgba(200,169,110,0.1)] transition-all duration-300"
                        />
                        <input
                            type="text"
                            placeholder="Valor da entrada"
                            className="flex-1 bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 md:py-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-gold/50 focus:outline-none focus:shadow-[0_0_10px_rgba(200,169,110,0.1)] transition-all duration-300"
                        />
                        <Button className="whitespace-nowrap mt-2 md:mt-0 py-3 md:py-3.5">Simule Já</Button>
                    </div>
                )}
            </div>
        </div>
    );
}
