"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { Send, CheckCircle } from "lucide-react";

const ddds = [
    "11", "12", "13", "14", "15", "16", "17", "18", "19",
    "21", "22", "24", "27", "28",
    "31", "32", "33", "34", "35", "37", "38",
    "41", "42", "43", "44", "45", "46",
    "47", "48", "49",
    "51", "53", "54", "55",
    "61", "62", "63", "64", "65", "66", "67", "68", "69",
    "71", "73", "74", "75", "77", "79",
    "81", "82", "83", "84", "85", "86", "87", "88", "89",
    "91", "92", "93", "94", "95", "96", "97", "98", "99",
];

export default function ContatoForm() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const [ddd, setDdd] = useState("11");
    const [telefone, setTelefone] = useState("");
    const [aceito, setAceito] = useState(false);
    const [enviado, setEnviado] = useState(false);
    const [errors, setErrors] = useState<{ telefone?: string; aceito?: string }>({});

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newErrors: typeof errors = {};

        if (!telefone || telefone.length < 8) {
            newErrors.telefone = "Informe um número válido";
        }
        if (!aceito) {
            newErrors.aceito = "Você deve aceitar os termos";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors({});
        setEnviado(true);
        setTimeout(() => setEnviado(false), 4000);
        setTelefone("");
        setAceito(false);
    };

    return (
        <section
            id="contato"
            className="py-20 relative overflow-hidden scroll-mt-24"
        >
            {/* Rich gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#1a1200] via-[#0d0d0a] to-[#0a0a0a]" />

            {/* Decorative radial glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-radial-[ellipse] from-gold/[0.06] to-transparent pointer-events-none" />

            <div className="max-w-3xl mx-auto px-4 md:px-6 relative z-10">
                <motion.div
                    ref={ref}
                    variants={fadeUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="text-center"
                >
                    <Badge variant="gold" className="mb-5">Fale Conosco</Badge>

                    <h2 className="font-display text-3xl md:text-4xl lg:text-[44px] font-bold mb-4 leading-tight">
                        Está na dúvida de qual carro levar?
                    </h2>
                    <p className="text-text-muted text-base md:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
                        Fique tranquilo! Nossos especialistas estão a postos para ajudar
                        você na escolha do carro seminovo ideal para o seu estilo.
                    </p>

                    {enviado ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="inline-flex items-center gap-2 glass-card text-green-400 border-green-500/30 rounded-xl px-6 py-4 text-sm font-medium"
                        >
                            <CheckCircle size={20} />
                            Solicitação enviada com sucesso! Em breve entraremos em contato.
                        </motion.div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="flex flex-col md:flex-row gap-3">
                                <select
                                    value={ddd}
                                    onChange={(e) => setDdd(e.target.value)}
                                    className="w-full md:w-24 bg-white/[0.04] border border-white/10 rounded-xl px-3 py-3 md:py-3.5 text-sm text-text-primary focus:border-gold/50 focus:outline-none focus:shadow-[0_0_10px_rgba(200,169,110,0.1)] transition-all duration-300 appearance-none cursor-pointer"
                                >
                                    {ddds.map((d) => (
                                        <option key={d} value={d}>({d})</option>
                                    ))}
                                </select>

                                <div className="flex-1">
                                    <input
                                        type="tel"
                                        value={telefone}
                                        onChange={(e) => setTelefone(e.target.value)}
                                        placeholder="9 9999-9999"
                                        className={`w-full bg-white/[0.04] border rounded-xl px-4 py-3 md:py-3.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:shadow-[0_0_10px_rgba(200,169,110,0.1)] transition-all duration-300 ${errors.telefone ? "border-red-500" : "border-white/10 focus:border-gold/50"
                                            }`}
                                    />
                                    {errors.telefone && (
                                        <p className="text-red-400 text-xs mt-1 text-left">{errors.telefone}</p>
                                    )}
                                </div>

                                <Button type="submit" size="lg" className="whitespace-nowrap">
                                    <Send size={16} />
                                    Solicitar Contato
                                </Button>
                            </div>

                            <label className="flex items-start gap-3 cursor-pointer justify-center">
                                <input
                                    type="checkbox"
                                    checked={aceito}
                                    onChange={(e) => setAceito(e.target.checked)}
                                    className="mt-0.5 w-4 h-4 rounded border-gold/50 bg-transparent text-gold accent-[#C8A96E] cursor-pointer"
                                />
                                <span className={`text-xs leading-relaxed ${errors.aceito ? "text-red-400" : "text-text-muted"}`}>
                                    Li e concordo com a{" "}
                                    <a href="#" className="text-gold underline underline-offset-2 hover:text-gold-light transition-colors">Política de Privacidade</a>
                                    {" "}e os{" "}
                                    <a href="#" className="text-gold underline underline-offset-2 hover:text-gold-light transition-colors">Termos de Uso</a>
                                </span>
                            </label>
                        </form>
                    )}
                </motion.div>
            </div>
        </section>
    );
}
