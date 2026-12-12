"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function PageLoader() {
    const [progress, setProgress] = useState(0);
    const [phase, setPhase] = useState<"loading" | "splitting" | "done">(
        "loading"
    );

    useEffect(() => {
        // Pastikan selalu mulai dari paling atas (Home) saat web dibuka/di-refresh
        if ("scrollRestoration" in window.history) {
            window.history.scrollRestoration = "manual";
        }
        if (window.location.hash) {
            window.history.replaceState(
                null,
                "",
                window.location.pathname + window.location.search
            );
        }
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setPhase("done");
            return;
        }

        document.body.style.overflow = "hidden";

        const start = performance.now();
        const duration = 1150;
        let rafId = 0;
        let timerId: ReturnType<typeof setTimeout> | undefined;

        const tick = (now: number) => {
            const elapsed = now - start;
            const ratio = Math.min(1, elapsed / duration);
            const eased = 1 - Math.pow(1 - ratio, 3);
            setProgress(Math.round(eased * 100));

            if (ratio < 1) {
                rafId = requestAnimationFrame(tick);
            } else {
                window.scrollTo({ top: 0, left: 0, behavior: "instant" });
                setPhase("splitting");
                document.body.style.overflow = "";
                timerId = setTimeout(() => setPhase("done"), 900);
            }
        };

        rafId = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(rafId);
            if (timerId) clearTimeout(timerId);
            document.body.style.overflow = "";
        };
    }, []);

    if (phase === "done") return null;

    const isSplitting = phase === "splitting";

    return (
        <div
            aria-hidden={isSplitting}
            className={`fixed inset-0 z-[100] overflow-hidden ${
                isSplitting ? "pointer-events-none" : ""
            }`}
        >
            {/* Top Shutter Curtain */}
            <div
                className={`absolute inset-x-0 top-0 h-1/2 bg-[#141235] transition-transform duration-[850ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
                    isSplitting ? "-translate-y-full" : "translate-y-0"
                }`}
            />

            {/* Bottom Shutter Curtain */}
            <div
                className={`absolute inset-x-0 bottom-0 h-1/2 bg-[#141235] transition-transform duration-[850ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
                    isSplitting ? "translate-y-full" : "translate-y-0"
                }`}
            />

            {/* Center Cyan Hairline Light Seam */}
            <div
                style={{
                    transform: `scaleX(${progress / 100})`,
                }}
                className={`pointer-events-none absolute left-0 right-0 top-1/2 z-20 h-px -translate-y-1/2 origin-center bg-gradient-to-r from-transparent via-[#15a8d6] to-transparent transition-opacity duration-300 ${
                    isSplitting ? "opacity-0" : "opacity-90"
                }`}
            />

            {/* Center Content (Logo + Tagline) */}
            <div
                className={`relative z-30 flex h-full w-full flex-col items-center justify-center px-6 transition-all duration-500 ease-out ${
                    isSplitting
                        ? "scale-105 opacity-0 blur-[4px]"
                        : "scale-100 opacity-100 blur-0"
                }`}
            >
                {/* Soft ambient studio glow */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#15a8d6]/12 blur-3xl"
                />

                <div className="relative flex flex-col items-center gap-5">
                    <Image
                        src="/images/Logo-heybooth-light.png"
                        alt="HEYBooth Kreatif"
                        width={240}
                        height={94}
                        priority
                        className="h-14 sm:h-16 w-auto object-contain animate-loader-logo"
                    />
                    <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.38em] text-white/60">
                        Visual Storytelling Studio
                    </p>
                </div>

                {/* Minimalist Editorial Counter (Bottom Right) */}
                <div className="absolute bottom-7 right-7 sm:bottom-10 sm:right-10 flex items-baseline gap-1 font-mono">
                    <span className="text-4xl sm:text-5xl font-light tracking-tighter text-white/85 tabular-nums">
                        {String(progress).padStart(2, "0")}
                    </span>
                    <span className="text-xs font-semibold text-[#15a8d6]">
                        %
                    </span>
                </div>

                {/* Minimalist Corner Label (Bottom Left) */}
                <div className="hidden sm:flex absolute bottom-10 left-10 items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.25em] text-white/45">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#15a8d6]" />
                    <span>HEYBooth · 2026</span>
                </div>
            </div>
        </div>
    );
}
