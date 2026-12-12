import Image from "next/image";
import Reveal from "@/app/components/Reveal";

// Ganti kontak di bawah dengan kontak resmi HEYBooth
const WHATSAPP_NUMBER = "6281234567890";
const WHATSAPP_DISPLAY = "+62 812-3456-7890";
const EMAIL = "hello@heybooth.id";
const INSTAGRAM_HANDLE = "@heybooth.kreatif";
const INSTAGRAM_URL = "https://instagram.com/heybooth.kreatif";

const FOOTER_NAV = [
    { label: "Home", href: "#" },
    { label: "Tentang Kami", href: "#tentang-kami" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Service", href: "#service" },
    { label: "Workflow", href: "#workflow" },
];

const FOOTER_SERVICES = [
    "Event & Corporate",
    "Music Video & Commercial",
    "Private Celebration",
    "Photobooth & Studio",
];

export default function Contact() {
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        "Halo HEYBooth Kreatif! Saya ingin konsultasi untuk proyek foto/video."
    )}`;

    return (
        <section
            id="contact"
            className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#1e1c4c] text-white pt-24 sm:pt-28 lg:pt-32 pb-20 sm:pb-10 px-5 sm:px-10 lg:px-16"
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

            {/* Studio Spotlight Glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 left-1/4 h-80 w-80 sm:h-[420px] sm:w-[420px] rounded-full bg-[#15a8d6]/15 blur-3xl"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-12 right-[8%] h-72 w-72 rounded-full bg-[#15a8d6]/10 blur-3xl"
            />

            {/* Subtle Oversized Background Typography Watermark */}
            <div
                aria-hidden="true"
                className="pointer-events-none select-none hidden lg:block absolute bottom-20 left-1/2 -translate-x-1/2 whitespace-nowrap font-brand text-[160px] font-extrabold uppercase tracking-[0.12em] text-white/[0.025]"
            >
                HEYBOOTH
            </div>

            {/* Main Contact Stage (vertically centered in upper/middle area) */}
            <div className="relative z-10 mx-auto my-auto w-full max-w-6xl py-8 lg:py-12">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-center">
                    {/* Left: Bold Statement + Primary CTA */}
                    <Reveal direction="left" className="lg:col-span-7 space-y-7">

                        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06] text-white">
                            Siap Abadikan Momen{" "}
                            <span className="text-[#15a8d6]">
                                Tak Terlupakan?
                            </span>
                        </h2>

                        <p className="max-w-xl text-base sm:text-lg text-white/75 leading-relaxed">
                            Punya jadwal acara, konsep music video, atau ide
                            visual sendiri? Hubungi kami langsung—tanpa ribet,
                            respon cepat.
                        </p>

                        <div className="flex flex-wrap items-center gap-4 pt-1">
                            <a
                                href={waUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-3 rounded-full bg-[#15a8d6] px-7 py-3.5 text-sm sm:text-base font-bold text-[#1e1c4c] shadow-lg shadow-[#15a8d6]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1ec0f2]"
                            >
                                <span>Mulai Chat WhatsApp</span>
                                <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                                    →
                                </span>
                            </a>
                            <a
                                href={`mailto:${EMAIL}`}
                                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm sm:text-base font-semibold text-white transition-colors duration-200 hover:border-[#15a8d6] hover:text-[#15a8d6]"
                            >
                                Kirim Email
                            </a>
                        </div>
                    </Reveal>

                    {/* Right: Interactive Editorial Directory */}
                    <Reveal
                        direction="right"
                        delay={160}
                        className="lg:col-span-5"
                    >
                        <div className="divide-y divide-white/15 border-y border-white/15">
                            {/* 01 WhatsApp */}
                            <a
                                href={waUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center justify-between gap-4 py-5 transition-colors"
                            >
                                <div className="min-w-0 space-y-1">
                                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#15a8d6]">
                                        01 · WhatsApp
                                    </p>
                                    <p className="text-xl sm:text-2xl font-extrabold tracking-tight text-white transition-colors group-hover:text-[#15a8d6] break-words">
                                        {WHATSAPP_DISPLAY}
                                    </p>
                                </div>
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-all duration-200 group-hover:border-[#15a8d6] group-hover:bg-[#15a8d6] group-hover:text-[#1e1c4c] group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                                    ↗
                                </span>
                            </a>

                            {/* 02 Email */}
                            <a
                                href={`mailto:${EMAIL}`}
                                className="group flex items-center justify-between gap-4 py-5 transition-colors"
                            >
                                <div className="min-w-0 space-y-1">
                                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#15a8d6]">
                                        02 · Email
                                    </p>
                                    <p className="text-xl sm:text-2xl font-extrabold tracking-tight text-white transition-colors group-hover:text-[#15a8d6] break-all">
                                        {EMAIL}
                                    </p>
                                </div>
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-all duration-200 group-hover:border-[#15a8d6] group-hover:bg-[#15a8d6] group-hover:text-[#1e1c4c] group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                                    ↗
                                </span>
                            </a>

                            {/* 03 Location */}
                            <div className="flex items-center justify-between gap-4 py-5">
                                <div className="min-w-0 space-y-1">
                                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#15a8d6]">
                                        03 · Lokasi
                                    </p>
                                    <p className="text-xl sm:text-2xl font-extrabold tracking-tight text-white break-words">
                                        Indonesia
                                    </p>
                                    <p className="text-xs sm:text-sm text-white/65">
                                        Tersedia untuk liputan on-location dalam
                                        &amp; luar kota.
                                    </p>
                                </div>
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#15a8d6]">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth={1.8}
                                        className="h-5 w-5"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                        />
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                        />
                                    </svg>
                                </span>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </div>

            {/* Rich Multi-Column Studio Footer */}
            <Reveal
                direction="up"
                delay={180}
                className="relative z-10 mx-auto w-full max-w-6xl pt-10"
            >
                <footer className="border-t border-white/15 pt-10 space-y-8">
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12">
                        {/* Brand Col */}
                        <div className="lg:col-span-4 space-y-3">
                            <a
                                href="#"
                                className="inline-flex items-center transition-transform duration-200 hover:scale-105"
                            >
                                <Image
                                    src="/images/Logo-heybooth-light.png"
                                    alt="HEYBooth Kreatif"
                                    width={200}
                                    height={78}
                                    className="h-9 sm:h-10 w-auto object-contain"
                                />
                            </a>
                            <p className="max-w-xs text-xs sm:text-sm leading-relaxed text-white/65">
                                Studio kreatif fotografi &amp; videografi untuk
                                mengabadikan setiap momen berharga menjadi
                                cerita visual yang tak lekang oleh waktu.
                            </p>
                        </div>

                        {/* Navigation Col */}
                        <div className="lg:col-span-2 space-y-3">
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#15a8d6]">
                                Navigasi
                            </p>
                            <ul className="space-y-2 text-xs sm:text-sm text-white/70">
                                {FOOTER_NAV.map((item) => (
                                    <li key={item.label}>
                                        <a
                                            href={item.href}
                                            className="transition hover:text-[#15a8d6]"
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Services Col */}
                        <div className="lg:col-span-3 space-y-3">
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#15a8d6]">
                                Layanan
                            </p>
                            <ul className="space-y-2 text-xs sm:text-sm text-white/70">
                                {FOOTER_SERVICES.map((svc) => (
                                    <li key={svc}>
                                        <a
                                            href="#service"
                                            className="transition hover:text-[#15a8d6]"
                                        >
                                            {svc}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Social & Hours Col */}
                        <div className="lg:col-span-3 space-y-3">
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#15a8d6]">
                                Jam &amp; Sosial Media
                            </p>
                            <p className="text-xs sm:text-sm text-white/70">
                                Senin – Minggu · 09.00 – 21.00 WIB
                            </p>
                            <a
                                href={INSTAGRAM_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white transition hover:border-[#15a8d6] hover:text-[#15a8d6]"
                            >
                                <span>Instagram</span>
                                <span className="text-[#15a8d6]">
                                    {INSTAGRAM_HANDLE}
                                </span>
                                <span>↗</span>
                            </a>
                        </div>
                    </div>

                    {/* Bottom Copyright Bar */}
                    <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row">
                        <p>© 2026 HEYBooth Kreatif. All rights reserved.</p>
                        <a
                            href="#"
                            className="inline-flex items-center gap-1.5 font-semibold text-white/70 transition hover:text-[#15a8d6]"
                        >
                            <span>Kembali ke Atas</span>
                            <span>↑</span>
                        </a>
                    </div>
                </footer>
            </Reveal>
        </section>
    );
}
