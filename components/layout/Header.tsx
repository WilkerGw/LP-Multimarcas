"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/Button";

const navLinks = [
    { label: "Comprar", href: "/#destaques" },
    { label: "Vender", href: "/vender" },
    { label: "Financiar", href: "/#contato" },
    { label: "Sobre", href: "/#qualidade" },
    { label: "Contato", href: "/#contato" },
];

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 80);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => { document.body.style.overflow = ""; };
    }, [mobileOpen]);

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
                    scrolled
                        ? "backdrop-blur-2xl bg-black/80 border-b border-gold/10 shadow-lg"
                        : "bg-transparent border-b border-transparent"
                )}
            >
                <div className="max-w-7xl mx-auto px-5 md:px-6 h-[72px] flex items-center justify-between">
                    {/* Logo */}
                    <motion.a
                        href="/"
                        className="font-display text-2xl font-bold tracking-tight"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                    >
                        <span className="text-text-primary">SN</span>
                        <span className="gold-gradient-text animate-pulse-gold">•</span>
                        <span className="text-text-primary">M</span>
                    </motion.a>

                    {/* Search - Desktop */}
                    <motion.div
                        className="hidden lg:flex items-center max-w-xs w-full"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className="relative w-full">
                            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                            <input
                                type="text"
                                placeholder="Buscar marca, modelo ou ano..."
                                className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-gold/50 focus:bg-white/[0.07] focus:outline-none focus:shadow-[0_0_15px_rgba(200,169,110,0.1)] transition-all duration-300"
                            />
                        </div>
                    </motion.div>

                    {/* Nav - Desktop */}
                    <nav className="hidden md:flex items-center gap-1">
                        {navLinks.map((link, i) => (
                            <motion.a
                                key={link.label}
                                href={link.href}
                                className="px-3 py-2 text-sm text-text-muted hover:text-gold transition-colors duration-200 relative group"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.15 + i * 0.05 }}
                            >
                                {link.label}
                                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-gold group-hover:w-full transition-all duration-300" />
                            </motion.a>
                        ))}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="ml-2"
                        >
                            <Button variant="outline" size="sm">
                                Entrar
                            </Button>
                        </motion.div>
                    </nav>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="md:hidden text-text-primary p-2 cursor-pointer"
                        aria-label="Menu"
                    >
                        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Gold accent line */}
                {scrolled && (
                    <div className="absolute bottom-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
                )}
            </header>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {mobileOpen && (
                    <>
                        <motion.div
                            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileOpen(false)}
                        />
                        <motion.div
                            className="fixed top-0 right-0 bottom-0 w-80 bg-surface/95 backdrop-blur-xl border-l border-gold/10 z-50 flex flex-col p-8 pt-24 overflow-y-auto"
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 30, stiffness: 300 }}
                        >
                            <button
                                onClick={() => setMobileOpen(false)}
                                className="absolute top-8 right-8 text-text-muted hover:text-text-primary cursor-pointer p-2"
                                aria-label="Fechar menu"
                            >
                                <X size={28} />
                            </button>

                            <nav className="flex flex-col gap-2">
                                {navLinks.map((link) => (
                                    <a
                                        key={link.label}
                                        href={link.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="px-4 py-4 text-xl text-text-muted hover:text-gold hover:bg-gold/5 rounded-xl transition-all duration-200"
                                    >
                                        {link.label}
                                    </a>
                                ))}
                            </nav>

                            <div className="mt-12">
                                <Button variant="outline" fullWidth size="lg">
                                    Entrar
                                </Button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
