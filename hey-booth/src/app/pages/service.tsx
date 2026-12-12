import type { ReactNode } from "react";
import Reveal from "@/app/components/Reveal";

type ServiceItem = {
    number: string;
    title: string;
    subtitle: string;
    description: string;
    features: string[];
    featured?: boolean;
    icon: ReactNode;
};

const SERVICES: ServiceItem[] = [
    {
        number: "01",
        title: "Event & Corporate",
        subtitle: "Dokumentasi Profesional",
        description:
            "Liputan visual menyeluruh untuk acara korporat, turnamen, seminar, launching produk, dan gathering dengan hasil tajam dan siap publikasi.",
        features: [
            "Liputan foto & video multi-angle",
            "Aftermovie 4K & highlight reels media sosial",
            "Preview foto cepat untuk kebutuhan press release",
        ],
        featured: true,
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                className="h-6 w-6"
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
        number: "02",
        title: "Music Video & Commercial",
        subtitle: "Produksi Sinematik",
        description:
            "Produksi video kreatif dari tahap konsep hingga pascaproduksi dengan visual berkarakter, pencahayaan artistik, dan color grading presisi.",
        features: [
            "Pengembangan konsep & storyboard",
            "Produksi kamera 4K & lighting sinematik",
            "Editing ritmis & color grading profesional",
        ],
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                className="h-6 w-6"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"
                />
            </svg>
        ),
    },
    {
        number: "03",
        title: "Private Celebration",
        subtitle: "Momen Personal & Hangat",
        description:
            "Mengabadikan ulang tahun, lamaran, intimate wedding, dan acara keluarga dengan gaya candid natural yang menangkap emosi asli setiap momen.",
        features: [
            "Video teaser & dokumentasi penuh",
            "Foto candid, detail dekorasi, & potret keluarga",
            "Galeri online pribadi mudah diunduh & dibagikan",
        ],
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                className="h-6 w-6"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                />
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                />
            </svg>
        ),
    },
    {
        number: "04",
        title: "Photobooth & Studio",
        subtitle: "Interaktif & Cetak Instan",
        description:
            "Hadirkan pengalaman seru di acara Anda lewat photobooth berkualitas studio dengan pencahayaan maksimal dan desain frame custom.",
        features: [
            "Desain template frame sesuai tema acara",
            "Cetak instan berkualitas + unduh softcopy via QR",
            "Setup pencahayaan studio & kru standby di lokasi",
        ],
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                className="h-6 w-6"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
            </svg>
        ),
    },
];

export default function Service() {
    return (
        <section
            id="service"
            className="relative w-full overflow-hidden bg-[#f4fafd] text-[#1e1c4c] pt-16 sm:pt-24 lg:pt-28 pb-10 sm:pb-16 px-5 sm:px-10 lg:px-16"
        >
            {/* Subtle top viewfinder corner accents (seamless flow into Workflow below) */}
            <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute top-6 left-6 h-8 w-8 border-t-2 border-l-2 border-[#1e1c4c]/20"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute top-6 right-6 h-8 w-8 border-t-2 border-r-2 border-[#1e1c4c]/20"
            />

            {/* Camera Focus Dot Grid Pattern */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.07]"
                style={{
                    backgroundImage:
                        "radial-gradient(#1e1c4c 1.25px, transparent 1.25px)",
                    backgroundSize: "28px 28px",
                }}
            />

            {/* 3D Tilted Frosted Capsules */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-12 h-28 w-64 sm:h-36 sm:w-80 -rotate-12 rounded-full opacity-75"
                style={{
                    background:
                        "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(165,230,250,0.6) 48%, rgba(21,168,214,0.28) 100%)",
                    boxShadow:
                        "inset -10px -10px 24px rgba(21,168,214,0.2), inset 8px 8px 18px rgba(255,255,255,0.9), 0 18px 40px rgba(30,28,76,0.08)",
                }}
            />
            <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute top-1/2 -left-16 h-20 w-48 rotate-12 rounded-full opacity-70"
                style={{
                    background:
                        "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(186,237,252,0.55) 55%, rgba(21,168,214,0.25) 100%)",
                    boxShadow:
                        "inset -8px -8px 18px rgba(21,168,214,0.18), inset 6px 6px 14px rgba(255,255,255,0.85), 0 14px 30px rgba(30,28,76,0.07)",
                }}
            />

            <div className="relative z-10 mx-auto w-full max-w-6xl space-y-12">
                {/* Heading & Description (2 columns) */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-start">
                    <Reveal direction="left">
                        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-[#1e1c4c]">
                            Ser<span className="text-[#15a8d6]">vice</span>
                        </h2>
                    </Reveal>
                    <Reveal direction="right" delay={120} className="md:justify-self-end">
                        <p className="max-w-lg text-base sm:text-lg font-medium text-[#1e1c4c]/80 leading-relaxed">
                            Solusi visual lengkap untuk setiap momen—dari
                            dokumentasi acara berskala besar hingga produksi visual
                            kreatif yang tajam dan bercerita.
                        </p>
                    </Reveal>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {SERVICES.map((service, index) => (
                        <Reveal
                            key={service.number}
                            direction="up"
                            delay={index * 110}
                            className="h-full"
                        >
                        <div
                            className={`group relative flex h-full flex-col justify-between rounded-2xl border p-5 sm:p-7 lg:p-8 transition-all duration-300 hover:-translate-y-1 ${service.featured
                                ? "border-[#15a8d6] bg-white shadow-xl shadow-[#15a8d6]/10"
                                : "border-[#1e1c4c]/12 bg-white shadow-sm hover:border-[#15a8d6]/60 hover:shadow-xl hover:shadow-[#1e1c4c]/5"
                                }`}
                        >
                            <div className="space-y-5">
                                {/* Top Row: Icon + Number / Badge */}
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1e1c4c] text-[#15a8d6] transition-transform duration-300 group-hover:scale-105">
                                        {service.icon}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {service.featured && (
                                            <span className="rounded-full bg-[#15a8d6]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0e89b0]">
                                                Populer
                                            </span>
                                        )}
                                        <span className="text-sm font-extrabold tracking-[0.15em] text-[#1e1c4c]/35">
                                            {service.number}
                                        </span>
                                    </div>
                                </div>

                                {/* Title & Description */}
                                <div className="space-y-2">
                                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#15a8d6]">
                                        {service.subtitle}
                                    </p>
                                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#1e1c4c]">
                                        {service.title}
                                    </h3>
                                    <p className="text-sm sm:text-base leading-relaxed text-[#1e1c4c]/75">
                                        {service.description}
                                    </p>
                                </div>

                                {/* Features */}
                                <ul className="space-y-2.5 pt-2">
                                    {service.features.map((feature) => (
                                        <li
                                            key={feature}
                                            className="flex items-start gap-2.5 text-sm font-medium text-[#1e1c4c]/85"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                                className="mt-0.5 h-4 w-4 shrink-0 text-[#15a8d6]"
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.415 0l-3.5-3.5a1 1 0 111.414-1.42l2.793 2.794 6.793-6.794a1 1 0 011.415 0z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Card Footer Link */}
                            <div className="mt-7 pt-5 border-t border-[#1e1c4c]/10">
                                <a
                                    href="#contact"
                                    className="inline-flex items-center gap-2 text-sm font-bold text-[#1e1c4c] transition-colors group-hover:text-[#15a8d6]"
                                >
                                    <span>Tanya Detail Paket</span>
                                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                                        →
                                    </span>
                                </a>
                            </div>
                        </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
