"use client";

import Navbar from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import VenderHero from "@/components/sections/VenderHero";
import VenderPassos from "@/components/sections/VenderPassos";
import VenderAvaliadorRapido from "@/components/sections/VenderAvaliadorRapido";
import VenderFormulario from "@/components/sections/VenderFormulario";
import ContatoForm from "@/components/sections/ContatoForm";
import { useScroll, useSpring, motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function VenderPage() {
    const [showForm, setShowForm] = useState(false);
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    const handleEvaluate = () => {
        setShowForm(true);
        setTimeout(() => {
            const formElement = document.getElementById("form-venda");
            if (formElement) {
                formElement.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        }, 100);
    };

    return (
        <main className="min-h-screen bg-black">
            {/* Scroll Progress Bar */}
            <motion.div className="fixed top-0 left-0 right-0 h-1 bg-gold z-60 origin-left" style={{ scaleX }} />

            <Navbar />

            <VenderHero />
            <VenderPassos />
            <VenderAvaliadorRapido onEvaluate={handleEvaluate} />

            <AnimatePresence>
                {showForm && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                    >
                        <VenderFormulario />
                    </motion.div>
                )}
            </AnimatePresence>

            <ContatoForm />

            <Footer />
        </main>
    );
}
