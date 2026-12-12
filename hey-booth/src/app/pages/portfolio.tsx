"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Reveal from "@/app/components/Reveal";

type PhotoCategory = {
    slug: string;
    name: string;
    tag: string;
    description: string;
    photos: string[];
};

const FEATURED_VIDEO = {
    title: "Golf Mandiri Tournament",
    category: "Video Teaser",
    client: "Bank Mandiri",
    year: "2026",
    videoSrc: "/videos/portfolio/golf-mandiri-full.webm?v=2",
    description:
        "Highlight teaser sinematik turnamen golf korporat dengan perpaduan sudut pandang dinamis, atmosfer eksklusif, dan color grading profesional.",
    deliverables: ["Aftermovie 4K", "Highlight Reels", "Event Coverage"],
};

const makePhotos = (slug: string, count = 9) =>
    Array.from(
        { length: count },
        (_, i) => `/images/portfolio/${slug}/${String(i + 1).padStart(2, "0")}.webp`
    );

const PHOTO_CATEGORIES: PhotoCategory[] = [
    {
        slug: "run-strive",
        name: "Run Strive",
        tag: "Sport Event",
        description:
            "Dokumentasi aksi lari penuh energi dengan freeze-motion tajam dan atmosfer komunitas yang hidup.",
        photos: makePhotos("run-strive"),
    },
    {
        slug: "biore-gbk",
        name: "Biore GBK",
        tag: "Brand Activation",
        description:
            "Liputan aktivasi brand di kawasan GBK dengan komposisi cerah, detail booth, dan interaksi audiens.",
        photos: makePhotos("biore-gbk"),
    },
    {
        slug: "padel-pik-north",
        name: "Padel PIK North",
        tag: "Sport & Lifestyle",
        description:
            "Potret gaya hidup olahraga padel yang dinamis dengan sudut sinematik dan tone warna segar.",
        photos: makePhotos("padel-pik-north"),
    },
    {
        slug: "famget-schneider",
        name: "Famget PT Schneider",
        tag: "Corporate Gathering",
        description:
            "Momen kebersamaan family gathering korporat yang hangat, candid, dan penuh keceriaan.",
        photos: makePhotos("famget-schneider"),
    },
    {
        slug: "wedding-naomi",
        name: "Wedding Naomi",
        tag: "Wedding",
        description:
            "Kisah hari bahagia yang intim dan emosional, diabadikan dengan sentuhan hangat dan elegan.",
        photos: makePhotos("wedding-naomi"),
    },
];

export default function Portfolio() {
    const [activeSlug, setActiveSlug] = useState<string>(
        PHOTO_CATEGORIES[0].slug
    );
    const [isMuted, setIsMuted] = useState(true);
    const [videoModalOpen, setVideoModalOpen] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
    const teaserVideoRef = useRef<HTMLVideoElement | null>(null);

    const toggleMute = (e: React.MouseEvent) => {
        e.stopPropagation();
        const nextMuted = !isMuted;
        setIsMuted(nextMuted);
        if (teaserVideoRef.current) {
            teaserVideoRef.current.muted = nextMuted;
            teaserVideoRef.current.play().catch(() => {});
        }
    };

    const activeCategory =
        PHOTO_CATEGORIES.find((cat) => cat.slug === activeSlug) ??
        PHOTO_CATEGORIES[0];

    useEffect(() => {
        if (!videoModalOpen && lightboxIndex === null) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setVideoModalOpen(false);
                setLightboxIndex(null);
            } else if (lightboxIndex !== null) {
                if (e.key === "ArrowRight") {
                    setLightboxIndex(
                        (prev) =>
                            prev === null
                                ? null
                                : (prev + 1) % activeCategory.photos.length
                    );
                } else if (e.key === "ArrowLeft") {
                    setLightboxIndex((prev) =>
                        prev === null
                            ? null
                            : (prev - 1 + activeCategory.photos.length) %
                            activeCategory.photos.length
                    );
                }
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [videoModalOpen, lightboxIndex, activeCategory.photos.length]);

    return (
        <section
            id="portfolio"
            className="relative w-full overflow-hidden bg-[#1e1c4c] text-white py-16 sm:py-24 lg:py-28 px-5 sm:px-10 lg:px-16"
        >
            {/* Subtle viewfinder corner accents */}
            <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute top-6 left-6 h-8 w-8 border-t-2 border-l-2 border-[#15a8d6]/30"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute top-6 right-6 h-8 w-8 border-t-2 border-r-2 border-[#15a8d6]/30"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute bottom-6 left-6 h-8 w-8 border-b-2 border-l-2 border-[#15a8d6]/30"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute bottom-6 right-6 h-8 w-8 border-b-2 border-r-2 border-[#15a8d6]/30"
            />

            {/* Camera Lens Aperture Rings & Soft Bokeh Glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-28 -left-28 h-80 w-80 sm:h-96 sm:w-96 rounded-full bg-[#15a8d6]/15 blur-3xl"
            />
            <svg
                aria-hidden="true"
                viewBox="0 0 400 400"
                fill="none"
                className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 sm:h-96 sm:w-96 text-[#15a8d6]/25"
            >
                <circle
                    cx="200"
                    cy="200"
                    r="180"
                    stroke="currentColor"
                    strokeWidth="1"
                />
                <circle
                    cx="200"
                    cy="200"
                    r="150"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeDasharray="6 10"
                />
                <circle
                    cx="200"
                    cy="200"
                    r="115"
                    stroke="currentColor"
                    strokeWidth="1"
                    opacity="0.7"
                />
                <line
                    x1="200"
                    y1="10"
                    x2="200"
                    y2="35"
                    stroke="currentColor"
                    strokeWidth="1.5"
                />
                <line
                    x1="390"
                    y1="200"
                    x2="365"
                    y2="200"
                    stroke="currentColor"
                    strokeWidth="1.5"
                />
                <line
                    x1="200"
                    y1="390"
                    x2="200"
                    y2="365"
                    stroke="currentColor"
                    strokeWidth="1.5"
                />
                <line
                    x1="10"
                    y1="200"
                    x2="35"
                    y2="200"
                    stroke="currentColor"
                    strokeWidth="1.5"
                />
            </svg>

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-[#15a8d6]/12 blur-3xl"
            />

            <div className="relative z-10 mx-auto max-w-[1400px] space-y-14">
                {/* 2-Column Editorial Header */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-end">
                    <Reveal direction="left" className="space-y-2">
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#15a8d6]">
                            Selected Works · 2026
                        </p>
                        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-white">
                            Port<span className="text-[#15a8d6]">folio</span>
                        </h2>
                    </Reveal>
                    <Reveal direction="right" delay={120} className="md:justify-self-end">
                        <p className="max-w-lg text-base sm:text-lg font-medium text-white/75 leading-relaxed">
                            Setiap proyek dikerjakan dengan pendekatan cerita yang
                            unik—mulai dari event olahraga, aktivasi brand,
                            gathering korporat, hingga momen pernikahan.
                        </p>
                    </Reveal>
                </div>

                {/* Single Full-Width Featured Video Teaser */}
                <Reveal direction="scale" delay={160}>
                <article
                    onClick={() => setVideoModalOpen(true)}
                    className="group relative w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-white/15 bg-[#151338] cursor-pointer shadow-2xl shadow-black/40 transition-all duration-300 hover:border-[#15a8d6]/70"
                >
                    {/* Video Frame (16:9 unobstructed on mobile & full-bleed on desktop) */}
                    <div className="relative aspect-video w-full overflow-hidden bg-black/50">
                        <video
                            ref={teaserVideoRef}
                            src={FEATURED_VIDEO.videoSrc}
                            autoPlay
                            loop
                            muted={isMuted}
                            playsInline
                            preload="auto"
                            className="h-full w-full object-cover"
                        />

                        {/* Bottom gradient (desktop overlay only) */}
                        <div className="pointer-events-none hidden sm:block absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#121033]/90 via-[#121033]/35 to-transparent" />

                        {/* Top bar: Live badge + Audio toggle */}
                        <div className="absolute inset-x-3 top-3 sm:inset-x-6 sm:top-6 z-10 flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#1e1c4c]/80 border border-[#15a8d6]/40 px-2.5 py-1 sm:px-3.5 sm:py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#15a8d6] backdrop-blur-md">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#15a8d6] animate-pulse" />
                                <span className="sm:hidden">Teaser</span>
                                <span className="hidden sm:inline">
                                    {FEATURED_VIDEO.category}
                                </span>
                            </span>

                            <button
                                type="button"
                                onClick={toggleMute}
                                aria-label={
                                    isMuted ? "Aktifkan suara" : "Matikan suara"
                                }
                                title={
                                    isMuted ? "Aktifkan suara" : "Matikan suara"
                                }
                                className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/20 bg-[#1e1c4c]/80 text-white backdrop-blur-md transition-colors hover:border-[#15a8d6] hover:bg-[#15a8d6] hover:text-[#1e1c4c] cursor-pointer"
                            >
                                {isMuted ? (
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                        className="h-4 w-4 sm:h-5 sm:w-5"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M11 5L6 9H2v6h4l5 4V5z"
                                        />
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M23 9l-6 6M17 9l6 6"
                                        />
                                    </svg>
                                ) : (
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                        className="h-4 w-4 sm:h-5 sm:w-5"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M11 5L6 9H2v6h4l5 4V5z"
                                        />
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M15.54 8.46a5 5 0 010 7.07M19.07 4.93a10 10 0 010 14.14"
                                        />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Info Bar: Below video on mobile (no overlap!), overlaid on sm+ desktop */}
                    <div className="relative sm:absolute sm:inset-x-0 sm:bottom-0 z-10 flex flex-col gap-3 p-4 sm:flex-row sm:items-end sm:justify-between sm:p-8">
                        <div className="max-w-2xl space-y-1">
                            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                                {FEATURED_VIDEO.client} · {FEATURED_VIDEO.year}
                            </p>
                            <h3 className="text-lg sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
                                {FEATURED_VIDEO.title}
                            </h3>
                            <p className="text-xs sm:text-base text-white/75 leading-relaxed">
                                {FEATURED_VIDEO.description}
                            </p>
                        </div>

                        <span className="inline-flex shrink-0 items-center gap-2 self-start sm:self-end rounded-full border border-white/20 bg-[#1e1c4c]/80 px-4 py-2 text-xs sm:text-sm font-bold text-white backdrop-blur-md transition-colors group-hover:border-[#15a8d6] group-hover:bg-[#15a8d6] group-hover:text-[#1e1c4c]">
                            <span>Tonton Fullscreen</span>
                            <span>↗</span>
                        </span>
                    </div>
                </article>
                </Reveal>

                {/* Photo Gallery Section by Category */}
                <Reveal direction="up" delay={120} className="space-y-8">
                    {/* Category Tabs & Active Info */}
                    <div className="flex flex-col gap-5 border-b border-white/15 pb-6 lg:flex-row lg:items-end lg:justify-between">
                        <div className="space-y-1.5">
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#15a8d6]">
                                Galeri Fotografi · {activeCategory.tag}
                            </p>
                            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                                {activeCategory.name}
                            </h3>
                            <p className="max-w-xl text-sm text-white/70">
                                {activeCategory.description}
                            </p>
                        </div>

                        {/* Category Filter Buttons */}
                        <div className="flex flex-wrap gap-2">
                            {PHOTO_CATEGORIES.map((category) => {
                                const isActive =
                                    category.slug === activeCategory.slug;
                                return (
                                    <button
                                        key={category.slug}
                                        type="button"
                                        onClick={() => {
                                            setActiveSlug(category.slug);
                                            setLightboxIndex(null);
                                        }}
                                        className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${isActive
                                            ? "bg-[#15a8d6] text-[#1e1c4c] shadow-lg shadow-[#15a8d6]/25"
                                            : "border border-white/15 bg-white/[0.04] text-white/80 hover:border-[#15a8d6]/60 hover:text-white"
                                            }`}
                                    >
                                        {category.name}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Natural-Ratio Masonry Photo Grid */}
                    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 space-y-4">
                        {activeCategory.photos.map((src, index) => (
                            <button
                                key={src}
                                type="button"
                                onClick={() => setLightboxIndex(index)}
                                className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] text-left transition-all duration-300 hover:border-[#15a8d6]/70 hover:shadow-xl hover:shadow-[#15a8d6]/10 cursor-pointer"
                            >
                                <Image
                                    src={src}
                                    alt={`${activeCategory.name} — Foto ${index + 1}`}
                                    width={1400}
                                    height={1000}
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                />
                                <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#121033]/75 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                    <span className="text-xs font-bold tracking-wider text-white/90">
                                        {activeCategory.name} ·{" "}
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#15a8d6] text-[#1e1c4c] text-xs font-bold">
                                        ↗
                                    </span>
                                </div>
                            </button>
                        ))}
                    </div>
                </Reveal>
            </div>

            {/* Video Lightbox Modal */}
            {videoModalOpen && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={FEATURED_VIDEO.title}
                    onClick={() => setVideoModalOpen(false)}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-4xl max-h-[90svh] overflow-y-auto rounded-2xl border border-white/15 bg-[#1e1c4c] shadow-2xl"
                    >
                        <button
                            type="button"
                            aria-label="Tutup video"
                            onClick={() => setVideoModalOpen(false)}
                            className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-[#15a8d6] hover:text-[#1e1c4c] cursor-pointer"
                        >
                            ✕
                        </button>
                        <div className="aspect-video w-full bg-black">
                            <video
                                src={FEATURED_VIDEO.videoSrc}
                                controls
                                autoPlay
                                loop
                                playsInline
                                className="h-full w-full object-contain"
                            />
                        </div>
                        <div className="p-6 space-y-2">
                            <p className="text-xs font-bold uppercase tracking-wider text-[#15a8d6]">
                                {FEATURED_VIDEO.client} · {FEATURED_VIDEO.year}
                            </p>
                            <h3 className="text-xl sm:text-2xl font-bold text-white">
                                {FEATURED_VIDEO.title}
                            </h3>
                            <p className="text-sm sm:text-base text-white/80">
                                {FEATURED_VIDEO.description}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Photo Lightbox Modal with Prev/Next */}
            {lightboxIndex !== null && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={`${activeCategory.name} photo viewer`}
                    onClick={() => setLightboxIndex(null)}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
                >
                    <button
                        type="button"
                        aria-label="Tutup foto"
                        onClick={() => setLightboxIndex(null)}
                        className="fixed top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition hover:bg-[#15a8d6] hover:text-[#1e1c4c] cursor-pointer"
                    >
                        ✕
                    </button>

                    <button
                        type="button"
                        aria-label="Foto sebelumnya"
                        onClick={(e) => {
                            e.stopPropagation();
                            setLightboxIndex(
                                (lightboxIndex -
                                    1 +
                                    activeCategory.photos.length) %
                                activeCategory.photos.length
                            );
                        }}
                        className="fixed left-3 sm:left-6 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white text-lg backdrop-blur-sm transition hover:bg-[#15a8d6] hover:text-[#1e1c4c] cursor-pointer"
                    >
                        ←
                    </button>

                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative flex max-h-[88svh] max-w-5xl flex-col items-center gap-3"
                    >
                        <Image
                            src={activeCategory.photos[lightboxIndex]}
                            alt={`${activeCategory.name} — Foto ${lightboxIndex + 1}`}
                            width={1400}
                            height={1400}
                            className="max-h-[80svh] w-auto rounded-xl object-contain shadow-2xl"
                        />
                        <p className="text-xs sm:text-sm font-semibold text-white/80">
                            {activeCategory.name} ·{" "}
                            {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                            {String(activeCategory.photos.length).padStart(
                                2,
                                "0"
                            )}
                        </p>
                    </div>

                    <button
                        type="button"
                        aria-label="Foto berikutnya"
                        onClick={(e) => {
                            e.stopPropagation();
                            setLightboxIndex(
                                (lightboxIndex + 1) %
                                activeCategory.photos.length
                            );
                        }}
                        className="fixed right-3 sm:right-6 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white text-lg backdrop-blur-sm transition hover:bg-[#15a8d6] hover:text-[#1e1c4c] cursor-pointer"
                    >
                        →
                    </button>
                </div>
            )}
        </section>
    );
}
