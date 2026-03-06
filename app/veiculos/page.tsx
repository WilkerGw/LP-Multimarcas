"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { veiculos, categorias } from "@/data/mock";
import CardVeiculo from "@/components/ui/CardVeiculo";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { Search, SlidersHorizontal, X, ArrowLeft } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";
import SectionNavigator from "@/components/ui/SectionNavigator";

export default function VeiculosPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategoria, setSelectedCategoria] = useState<string>("Todas");
    const [selectedMarca, setSelectedMarca] = useState<string>("Todas");
    const [precoMin, setPrecoMin] = useState<string>("");
    const [precoMax, setPrecoMax] = useState<string>("");
    const [showFilters, setShowFilters] = useState(false);

    // Get unique brands
    const marcas = useMemo(() => {
        const uniqueMarcas = Array.from(new Set(veiculos.map((v) => v.marca)));
        return ["Todas", ...uniqueMarcas.sort()];
    }, []);

    const categoriasList = ["Todas", ...categorias.filter(c => c.nome !== "Ver Tudo").map(c => c.nome)];

    const filteredVeiculos = useMemo(() => {
        return veiculos.filter((v) => {
            const matchesSearch =
                v.marca.toLowerCase().includes(searchTerm.toLowerCase()) ||
                v.modelo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                v.versao.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesCategoria = selectedCategoria === "Todas" || v.categoria === selectedCategoria;
            const matchesMarca = selectedMarca === "Todas" || v.marca === selectedMarca;

            const pMin = precoMin ? Number(precoMin) : 0;
            const pMax = precoMax ? Number(precoMax) : Infinity;
            const matchesPreco = v.preco >= pMin && v.preco <= pMax;

            return matchesSearch && matchesCategoria && matchesMarca && matchesPreco;
        });
    }, [searchTerm, selectedCategoria, selectedMarca, precoMin, precoMax]);

    return (
        <>
            <Header />
            <main className="min-h-screen bg-primary pt-32 pb-20">
                <div className="max-w-7xl mx-auto px-4 md:px-6">

                    {/* Header */}
                    <div className="mb-6 flex items-center justify-between">
                        <Link href="/" className="inline-flex items-center gap-2 text-text-muted hover:text-white transition-colors">
                            <ArrowLeft size={20} />
                            <span>Voltar para o início</span>
                        </Link>
                    </div>
                    <div className="mb-10 text-center md:text-left">
                        <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
                            Nossos <span className="gold-gradient-text">Veículos</span>
                        </h1>
                        <p className="text-text-muted text-lg max-w-2xl mx-auto md:mx-0">
                            Encontre o carro perfeito para o seu estilo. Temos diversas opções revisadas e com garantia.
                        </p>
                    </div>

                    {/* Filters and Search */}
                    <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-center">
                        <div className="relative w-full md:w-96">
                            <input
                                type="text"
                                placeholder="Buscar por marca, modelo ou versão..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-12 pr-12 text-white transition-colors focus:border-gold/50 focus:outline-none"
                            />
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={20} />
                            {searchTerm && (
                                <button
                                    onClick={() => setSearchTerm("")}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-white"
                                >
                                    <X size={16} />
                                </button>
                            )}
                        </div>

                        <Button
                            variant="outline"
                            onClick={() => setShowFilters(!showFilters)}
                            className="w-full md:w-auto"
                        >
                            <SlidersHorizontal size={20} />
                            {showFilters ? "Ocultar Filtros" : "Mostrar Filtros"}
                        </Button>
                    </div>

                    {/* Extended Filters */}
                    <AnimatePresence>
                        {showFilters && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden mb-10"
                            >
                                <div className="flex flex-col gap-6 rounded-2xl border border-white/10 bg-white/5 p-6 md:flex-row">
                                    <div className="flex-1">
                                        <label className="mb-2 block text-sm font-medium text-text-muted">
                                            Marca
                                        </label>
                                        <div className="relative">
                                            <select
                                                value={selectedMarca}
                                                onChange={(e) => setSelectedMarca(e.target.value)}
                                                className="w-full appearance-none rounded-xl border border-white/10 bg-primary py-3 px-4 text-white focus:border-gold/50 focus:outline-none"
                                            >
                                                {marcas.map(marca => (
                                                    <option key={marca} value={marca}>{marca}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <label className="mb-2 block text-sm font-medium text-text-muted">
                                            Categoria
                                        </label>
                                        <div className="relative">
                                            <select
                                                value={selectedCategoria}
                                                onChange={(e) => setSelectedCategoria(e.target.value)}
                                                className="w-full appearance-none rounded-xl border border-white/10 bg-primary py-3 px-4 text-white focus:border-gold/50 focus:outline-none"
                                            >
                                                {categoriasList.map(cat => (
                                                    <option key={cat} value={cat}>{cat}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div className="flex-1">
                                        <label className="mb-2 block text-sm font-medium text-text-muted">
                                            Preço Mínimo
                                        </label>
                                        <input
                                            type="number"
                                            placeholder="R$ 0"
                                            value={precoMin}
                                            onChange={(e) => setPrecoMin(e.target.value)}
                                            className="w-full rounded-xl border border-white/10 bg-primary py-3 px-4 text-white focus:border-gold/50 focus:outline-none placeholder:text-white/20"
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <label className="mb-2 block text-sm font-medium text-text-muted">
                                            Preço Máximo
                                        </label>
                                        <input
                                            type="number"
                                            placeholder="Sem limite"
                                            value={precoMax}
                                            onChange={(e) => setPrecoMax(e.target.value)}
                                            className="w-full rounded-xl border border-white/10 bg-primary py-3 px-4 text-white focus:border-gold/50 focus:outline-none placeholder:text-white/20"
                                        />
                                    </div>

                                    <div className="flex items-end flex-none md:w-auto">
                                        <Button
                                            variant="ghost"
                                            onClick={() => {
                                                setSearchTerm("");
                                                setSelectedCategoria("Todas");
                                                setSelectedMarca("Todas");
                                                setPrecoMin("");
                                                setPrecoMax("");
                                            }}
                                            className="mb-1 w-full mt-auto"
                                        >
                                            Limpar Filtros
                                        </Button>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Grid */}
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {filteredVeiculos.length > 0 ? (
                            filteredVeiculos.map((veiculo) => (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.3 }}
                                    key={veiculo.id}
                                >
                                    <CardVeiculo veiculo={veiculo} />
                                </motion.div>
                            ))
                        ) : (
                            <div className="col-span-full py-20 text-center flex flex-col items-center">
                                <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/5">
                                    <Search className="text-gold" size={32} />
                                </div>
                                <h3 className="mb-2 text-2xl font-bold">Nenhum veículo encontrado</h3>
                                <p className="text-text-muted">
                                    Tente ajustar seus filtros ou termos de pesquisa para encontrar o que procura.
                                </p>
                                <Button
                                    className="mt-6"
                                    onClick={() => {
                                        setSearchTerm("");
                                        setSelectedCategoria("Todas");
                                        setSelectedMarca("Todas");
                                        setPrecoMin("");
                                        setPrecoMax("");
                                    }}
                                >
                                    Limpar Todos os Filtros
                                </Button>
                            </div>
                        )}
                    </div>

                </div>
            </main>
            <Footer />
            <CustomCursor />
            <SectionNavigator />
        </>
    );
}
