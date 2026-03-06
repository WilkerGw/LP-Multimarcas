"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import Button from "@/components/ui/Button";
import { ChevronRight, ChevronLeft, Check } from "lucide-react";

type FormStep = 1 | 2 | 3;

export default function VenderFormulario() {
    const [step, setStep] = useState<FormStep>(1);

    return (
        <section id="form-venda" className="py-24 bg-surface/50 border-y border-white/5">
            <div className="max-w-4xl mx-auto px-4 md:px-6">
                <div className="text-center mb-12">
                    <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
                        Detalhes do seu <span className="gold-gradient-text">veículo</span>
                    </h2>
                    <p className="text-text-muted">Preencha os campos abaixo para iniciar a avaliação</p>
                </div>

                {/* Progress Bar */}
                <div className="mb-12 relative flex justify-between">
                    <div className="absolute top-1/2 left-0 right-0 h-1 bg-white/5 -translate-y-1/2" />
                    <motion.div
                        className="absolute top-1/2 left-0 h-1 bg-gold -translate-y-1/2"
                        initial={{ width: "0%" }}
                        animate={{ width: `${(step - 1) * 50}%` }}
                    />

                    {[1, 2, 3].map((s) => (
                        <div key={s} className="relative z-10 flex flex-col items-center">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500 bg-surface ${step >= s ? "border-gold text-gold shadow-[0_0_15px_rgba(200,169,110,0.3)]" : "border-white/10 text-white/30"
                                }`}>
                                {step > s ? <Check size={20} /> : s}
                            </div>
                            <span className={`text-[10px] mt-2 uppercase tracking-widest font-bold ${step >= s ? "text-gold" : "text-text-muted opacity-50"
                                }`}>
                                {s === 1 ? "Veículo" : s === 2 ? "Contato" : "Concluído"}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Form Steps */}
                <div className="bg-black/40 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl overflow-hidden min-h-[400px]">
                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-text-muted">Placa (opcional)</label>
                                        <input type="text" placeholder="AAA-0000" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-gold/50 focus:outline-none transition-all" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-text-muted">Quilometragem</label>
                                        <input type="number" placeholder="25.000" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-gold/50 focus:outline-none transition-all" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-text-muted">Marca</label>
                                        <select className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-gold/50 focus:outline-none transition-all appearance-none cursor-pointer">
                                            <option>Selecione a marca</option>
                                            <option>BMW</option>
                                            <option>Audi</option>
                                            <option>Mercedes-Benz</option>
                                            <option>Toyota</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-text-muted">Ano</label>
                                        <select className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-gold/50 focus:outline-none transition-all appearance-none cursor-pointer">
                                            <option>Selecione o ano</option>
                                            <option>2024</option>
                                            <option>2023</option>
                                            <option>2022</option>
                                            <option>2021</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="pt-6">
                                    <Button fullWidth onClick={() => setStep(2)}>
                                        Próximo Passo <ChevronRight className="ml-2" size={18} />
                                    </Button>
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-text-muted">Nome Completo</label>
                                        <input type="text" placeholder="Seu nome aqui" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-gold/50 focus:outline-none transition-all" />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-text-muted">WhatsApp</label>
                                            <input type="tel" placeholder="(11) 99999-9999" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-gold/50 focus:outline-none transition-all" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-text-muted">E-mail</label>
                                            <input type="email" placeholder="seuemail@exemplo.com" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-gold/50 focus:outline-none transition-all" />
                                        </div>
                                    </div>
                                </div>
                                <div className="pt-6 flex gap-4">
                                    <Button variant="outline" className="px-6" onClick={() => setStep(1)}>
                                        <ChevronLeft size={18} />
                                    </Button>
                                    <Button fullWidth onClick={() => setStep(3)}>
                                        Solicitar Avaliação
                                    </Button>
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center py-10"
                            >
                                <div className="w-20 h-20 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <Check className="text-gold" size={40} />
                                </div>
                                <h3 className="font-display text-3xl font-bold text-white mb-4">Solicitação Enviada!</h3>
                                <p className="text-text-muted mb-8 max-w-sm mx-auto">
                                    Nossos consultores já receberam seus dados e entrarão em contato em breve via WhatsApp.
                                </p>
                                <Button onClick={() => setStep(1)} variant="outline">
                                    Voltar para o início
                                </Button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
