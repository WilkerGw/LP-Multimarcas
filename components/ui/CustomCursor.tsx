"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const position = useRef({ x: 0, y: 0 });
    const target = useRef({ x: 0, y: 0 });

    useEffect(() => {
        // Only on desktop
        if (typeof window === "undefined" || window.matchMedia("(pointer: coarse)").matches) return;

        const handleMouseMove = (e: MouseEvent) => {
            target.current = { x: e.clientX, y: e.clientY };
            if (!isVisible) setIsVisible(true);
        };

        const handleMouseLeave = () => setIsVisible(false);
        const handleMouseEnter = () => setIsVisible(true);

        const handleElementHover = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const isClickable = target.closest("a, button, [role='button'], input, select, textarea, [data-cursor-hover]");
            setIsHovering(!!isClickable);
        };

        document.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mousemove", handleElementHover);
        document.addEventListener("mouseleave", handleMouseLeave);
        document.addEventListener("mouseenter", handleMouseEnter);

        let animationId: number;
        const animate = () => {
            position.current.x += (target.current.x - position.current.x) * 0.15;
            position.current.y += (target.current.y - position.current.y) * 0.15;

            if (cursorRef.current) {
                cursorRef.current.style.transform = `translate(${position.current.x - 10}px, ${position.current.y - 10}px) scale(${isHovering ? 1.5 : 1})`;
            }

            animationId = requestAnimationFrame(animate);
        };

        animationId = requestAnimationFrame(animate);

        return () => {
            document.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("mousemove", handleElementHover);
            document.removeEventListener("mouseleave", handleMouseLeave);
            document.removeEventListener("mouseenter", handleMouseEnter);
            cancelAnimationFrame(animationId);
        };
    }, [isHovering, isVisible]);

    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
        return null;
    }

    return (
        <div
            ref={cursorRef}
            className="fixed top-0 left-0 w-5 h-5 rounded-full border-2 border-gold pointer-events-none z-[9999] mix-blend-difference transition-opacity duration-200"
            style={{ opacity: isVisible ? 0.8 : 0 }}
        />
    );
}
