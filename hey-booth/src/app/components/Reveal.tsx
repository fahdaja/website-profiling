"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealDirection = "up" | "left" | "right" | "scale";

type RevealProps = {
    children: ReactNode;
    delay?: number;
    direction?: RevealDirection;
    className?: string;
};

const HIDDEN_CLASSES: Record<RevealDirection, string> = {
    up: "opacity-0 translate-y-8 blur-[3px]",
    left: "opacity-0 -translate-x-8 blur-[3px]",
    right: "opacity-0 translate-x-8 blur-[3px]",
    scale: "opacity-0 scale-[0.96] blur-[3px]",
};

export default function Reveal({
    children,
    delay = 0,
    direction = "up",
    className = "",
}: RevealProps) {
    const ref = useRef<HTMLDivElement | null>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setVisible(true);
            return;
        }

        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.unobserve(el);
                }
            },
            { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            style={{ transitionDelay: `${delay}ms` }}
            className={`transition-all duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                visible ? "opacity-100 blur-0" : HIDDEN_CLASSES[direction]
            } ${className}`}
        >
            {children}
        </div>
    );
}
