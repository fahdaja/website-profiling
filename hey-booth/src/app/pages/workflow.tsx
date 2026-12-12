"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Reveal from "@/app/components/Reveal";

type WorkflowStep = {
    title: string;
    description: string;
    icon: ReactNode;
};

const WORKFLOW_STEPS: WorkflowStep[] = [
    {
        title: "Consultation",
        description:
            "Melalui pertemuan atau komunikasi online, kami akan berdiskusi tentang konsep, tujuan, jadwal, dan detail acara untuk memahami harapan Anda dengan baik.",
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
                className="h-14 w-14 sm:h-16 sm:w-16"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a2 2 0 01-2-2v-1m0-3V6a2 2 0 012-2h6a2 2 0 012 2v4a2 2 0 01-2 2H9l-4 4V8a2 2 0 012-2z"
                />
            </svg>
        ),
    },
    {
        title: "Agreement",
        description:
            "Setelah konsultasi, kami menyusun kesepakatan yang mencakup ruang lingkup layanan, moodboard, jadwal produksi, biaya, dan syarat kerja sama.",
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
                className="h-14 w-14 sm:h-16 sm:w-16"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
            </svg>
        ),
    },
    {
        title: "Booking & Payment",
        description:
            "Konfirmasi tanggal acara dengan pembayaran DP sesuai kesepakatan agar tim, peralatan 4K, dan jadwal produksi langsung terkunci khusus untuk Anda.",
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
                className="h-14 w-14 sm:h-16 sm:w-16"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                />
            </svg>
        ),
    },
    {
        title: "Production",
        description:
            "Eksekusi pengambilan foto & video di lokasi pada hari H dengan komposisi matang, pencahayaan presisi, dan arahan yang nyaman bagi klien.",
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
                className="h-14 w-14 sm:h-16 sm:w-16"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M4 6h9a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2z"
                />
            </svg>
        ),
    },
    {
        title: "Editing & Delivery",
        description:
            "Seleksi momen terbaik, editing ritmis, color grading sinematik, hingga pengiriman seluruh hasil akhir resolusi tinggi melalui galeri online.",
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
                className="h-14 w-14 sm:h-16 sm:w-16"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
            </svg>
        ),
    },
];

export default function Workflow() {
    const trackRef = useRef<HTMLDivElement | null>(null);
    const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
    const [progress, setProgress] = useState(0);
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const track = trackRef.current;
            if (!track) return;

            const rect = track.getBoundingClientRect();
            const triggerY = window.innerHeight * 0.55;
            const totalHeight = rect.height;
            const passed = triggerY - rect.top;
            const ratio = Math.min(1, Math.max(0, passed / totalHeight));
            setProgress(ratio);

            let current = 0;
            itemRefs.current.forEach((el, idx) => {
                if (!el) return;
                const elRect = el.getBoundingClientRect();
                if (elRect.top <= triggerY) {
                    current = idx;
                }
            });
            setActiveIndex(current);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("resize", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };
    }, []);

    return (
        <section
            id="workflow"
            className="relative w-full overflow-hidden bg-[#f4fafd] text-[#1e1c4c] pt-10 sm:pt-16 pb-16 sm:pb-24 lg:pb-32 px-5 sm:px-10 lg:px-16"
        >
            {/* Subtle bottom viewfinder corner accents (completes unified light frame with Service) */}
            <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute bottom-6 left-6 h-8 w-8 border-b-2 border-l-2 border-[#1e1c4c]/20"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute bottom-6 right-6 h-8 w-8 border-b-2 border-r-2 border-[#1e1c4c]/20"
            />

            {/* Subtle Matching Dot Grid Continuation */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                    backgroundImage:
                        "radial-gradient(#1e1c4c 1.25px, transparent 1.25px)",
                    backgroundSize: "28px 28px",
                }}
            />

            {/* Video Editing Timeline Ruler / Timecode Accent (Right Edge) */}
            <div
                aria-hidden="true"
                className="pointer-events-none hidden xl:flex flex-col justify-between items-end absolute top-24 bottom-24 right-8 select-none text-[10px] font-mono font-semibold tracking-widest text-[#1e1c4c]/30"
            >
                {["00:01", "00:02", "00:03", "00:04", "00:05"].map((tc) => (
                    <div key={tc} className="flex items-center gap-2">
                        <span>{tc}</span>
                        <span className="h-px w-6 bg-[#15a8d6]/60" />
                    </div>
                ))}
            </div>

            {/* Subtle Diagonal Light Ribbon */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -right-12 h-32 w-80 -rotate-12 rounded-full bg-gradient-to-r from-[#15a8d6]/20 via-[#15a8d6]/10 to-transparent blur-2xl"
            />

            <div className="relative z-10 mx-auto w-full max-w-6xl space-y-12">
                {/* Header */}
                <Reveal direction="left" className="max-w-2xl space-y-3">
                    <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1e1c4c]">
                        Work<span className="text-[#15a8d6]">flow</span>
                    </h2>
                    <p className="text-sm sm:text-base text-[#1e1c4c]/75 leading-relaxed">
                        HEYBooth Kreatif memastikan proses yang mudah, jelas,
                        dan efisien dalam mengakses setiap layanan kami.
                    </p>
                </Reveal>

                {/* Vertical Checkpoint Sequence */}
                <div ref={trackRef} className="relative pl-8 sm:pl-16">
                    {/* Base vertical rail */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 bottom-0 left-2.5 sm:left-5 w-1 -translate-x-1/2 rounded-full bg-[#1e1c4c]/15"
                    />

                    {/* Scroll-filled progress rail */}
                    <div
                        aria-hidden="true"
                        style={{ height: `${progress * 100}%` }}
                        className="pointer-events-none absolute top-0 left-2.5 sm:left-5 w-1 -translate-x-1/2 rounded-full bg-[#15a8d6] transition-[height] duration-150 ease-out"
                    />

                    {/* Step Cards */}
                    <div className="space-y-5 sm:space-y-6">
                        {WORKFLOW_STEPS.map((step, index) => {
                            const isReached = index <= activeIndex;
                            const isCurrent = index === activeIndex;

                            return (
                                <div
                                    key={step.title}
                                    ref={(el) => {
                                        itemRefs.current[index] = el;
                                    }}
                                    onClick={() => setActiveIndex(index)}
                                    className="relative cursor-pointer"
                                >
                                    {/* Checkpoint Dot */}
                                    <span
                                        aria-hidden="true"
                                        className={`absolute -left-[22px] sm:-left-11 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 ${isCurrent
                                            ? "h-5 w-5 bg-[#15a8d6] ring-4 ring-[#15a8d6]/30 shadow-md shadow-[#15a8d6]/50"
                                            : isReached
                                                ? "h-4 w-4 bg-[#15a8d6] ring-4 ring-[#f4fafd]"
                                                : "h-3.5 w-3.5 bg-[#1e1c4c]/25 ring-4 ring-[#f4fafd]"
                                            }`}
                                    />

                                    {/* Wide Sequence Card */}
                                    <Reveal direction="up" delay={index * 80}>
                                    <div
                                        className={`flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl bg-[#1e1c4c] p-5 sm:p-8 lg:p-10 transition-all duration-500 ${isReached
                                            ? "opacity-100 shadow-xl shadow-[#1e1c4c]/15"
                                            : "opacity-35 hover:opacity-70"
                                            }`}
                                    >
                                        <div className="max-w-xl space-y-2.5">
                                            <h3 className="text-xl sm:text-2xl font-extrabold text-[#15a8d6]">
                                                {step.title}
                                            </h3>
                                            <p className="text-sm sm:text-base leading-relaxed text-white/80">
                                                {step.description}
                                            </p>
                                        </div>

                                        <div
                                            className={`shrink-0 transition-colors duration-300 ${isReached
                                                ? "text-[#15a8d6]"
                                                : "text-[#15a8d6]/50"
                                                }`}
                                        >
                                            {step.icon}
                                        </div>
                                    </div>
                                    </Reveal>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
