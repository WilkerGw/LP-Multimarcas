"use client";

import { useEffect, useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SectionNavigator() {
    const [sections, setSections] = useState<HTMLElement[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        // Find all sections on the page
        const elements = Array.from(document.querySelectorAll("section"));
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSections(elements);

        const handleScroll = () => {
            const scrollPosition = window.scrollY + window.innerHeight / 2;

            let activeIndex = 0;
            for (let i = 0; i < elements.length; i++) {
                if (elements[i].offsetTop <= scrollPosition) {
                    activeIndex = i;
                }
            }
            setCurrentIndex(activeIndex);
        };

        window.addEventListener("scroll", handleScroll);
        // Initial check
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (index: number) => {
        if (index >= 0 && index < sections.length) {
            sections[index].scrollIntoView({ behavior: "smooth" });
        }
    };

    if (sections.length === 0) return null;

    return (
        <div className="fixed right-2 top-1/2 -translate-y-1/2 z-100 flex flex-col gap-2 opacity-10 hover:opacity-100 transition-opacity duration-300">
            <button
                onClick={() => scrollToSection(currentIndex - 1)}
                disabled={currentIndex === 0}
                className={cn(
                    "p-2 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-white transition-all",
                    currentIndex === 0 ? "opacity-30 cursor-not-allowed" : "hover:bg-gold/20 hover:text-gold cursor-pointer"
                )}
                aria-label="Seção anterior"
            >
                <ChevronUp size={20} />
            </button>
            <button
                onClick={() => scrollToSection(currentIndex + 1)}
                disabled={currentIndex === sections.length - 1}
                className={cn(
                    "p-2 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-white transition-all",
                    currentIndex === sections.length - 1 ? "opacity-30 cursor-not-allowed" : "hover:bg-gold/20 hover:text-gold cursor-pointer"
                )}
                aria-label="Próxima seção"
            >
                <ChevronDown size={20} />
            </button>
        </div>
    );
}
