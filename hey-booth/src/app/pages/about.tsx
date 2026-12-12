import Reveal from "@/app/components/Reveal";

const HIGHLIGHTS = [
    {
        number: "01",
        title: "Visual Storytelling",
        description:
            "Setiap bidikan dan potongan video dirangkai menjadi narasi yang hidup—bukan sekadar dokumentasi biasa.",
    },
    {
        number: "02",
        title: "Kualitas Sinematik",
        description:
            "Komposisi matang, pencahayaan presisi, dan color grading berkarakter dengan standar produksi 4K.",
    },
    {
        number: "03",
        title: "Pendekatan Personal",
        description:
            "Konsep visual disesuaikan dengan identitas brand maupun suasana hangat di setiap momen spesial Anda.",
    },
];

const STATS = [
    { value: "150+", label: "Momen & Proyek Terabadikan" },
    { value: "4K", label: "Standar Produksi Visual" },
    { value: "5+ Thn", label: "Pengalaman Kreatif" },
    { value: "100%", label: "Konsep Custom & Autentik" },
];

const SPECIALTIES = [
    "Event & Corporate",
    "Music Video",
    "Private Celebration",
    "Teaser & Highlight",
    "Creative Portrait",
];

export default function About() {
    return (
        <section
            id="tentang-kami"
            className="relative w-full bg-[#15a8d6] text-[#1e1c4c] overflow-hidden py-16 sm:py-24 lg:py-25 px-5 sm:px-10 lg:px-16 flex items-center"
        >
            {/* Subtle viewfinder corner accents */}
            <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute top-6 left-6 h-8 w-8 border-t-2 border-l-2 border-[#1e1c4c]/30"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute top-6 right-6 h-8 w-8 border-t-2 border-r-2 border-[#1e1c4c]/30"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute bottom-6 left-6 h-8 w-8 border-b-2 border-l-2 border-[#1e1c4c]/30"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute bottom-6 right-6 h-8 w-8 border-b-2 border-r-2 border-[#1e1c4c]/30"
            />

            {/* 3D Floating Sphere Background Accents */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 sm:h-72 sm:w-72 lg:h-88 lg:w-88 rounded-full opacity-75"
                style={{
                    background:
                        "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.85) 0%, rgba(140,232,255,0.5) 28%, rgba(21,168,214,0.35) 62%, rgba(30,28,76,0.42) 100%)",
                    boxShadow:
                        "inset -18px -18px 36px rgba(30,28,76,0.28), inset 10px 10px 24px rgba(255,255,255,0.5), 0 25px 50px rgba(30,28,76,0.18)",
                }}
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -left-14 h-44 w-44 sm:h-60 sm:w-60 rounded-full opacity-70"
                style={{
                    background:
                        "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.75) 0%, rgba(110,220,250,0.45) 32%, rgba(17,138,178,0.45) 68%, rgba(30,28,76,0.48) 100%)",
                    boxShadow:
                        "inset -14px -14px 28px rgba(30,28,76,0.3), inset 8px 8px 18px rgba(255,255,255,0.45), 0 20px 40px rgba(30,28,76,0.18)",
                }}
            />
            <div
                aria-hidden="true"
                className="pointer-events-none hidden lg:block absolute bottom-10 left-[34%] h-16 w-16 rounded-full opacity-80"
                style={{
                    background:
                        "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.9) 0%, rgba(140,232,255,0.6) 35%, rgba(30,28,76,0.45) 100%)",
                    boxShadow:
                        "inset -6px -6px 12px rgba(30,28,76,0.3), inset 4px 4px 8px rgba(255,255,255,0.55), 0 12px 24px rgba(30,28,76,0.2)",
                }}
            />

            <div className="relative z-10 mx-auto w-full max-w-6xl">
                {/* Main editorial grid */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-center">
                    {/* Left column: Tagline */}
                    <Reveal direction="left" className="lg:col-span-5 space-y-4">
                        <h3 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.1] text-[#1e1c4c]">
                            #Make a Story{" "}
                            <span className="inline-block bg-[#1e1c4c] text-[#15a8d6] px-3.5 py-1 mt-1.5 rounded-md">
                                With Us
                            </span>
                        </h3>
                    </Reveal>

                    {/* Right column: Brand story */}
                    <Reveal direction="right" delay={150} className="lg:col-span-7">
                        <div className="max-w-2xl space-y-5 text-base sm:text-lg lg:text-[19px] font-medium leading-relaxed text-[#1e1c4c]">
                            <p>
                                <span className="font-bold underline decoration-[#1e1c4c]/50 decoration-2 underline-offset-4">
                                    HEYBooth
                                </span>{" "}
                                adalah studio kreatif fotografi dan videografi
                                yang hadir untuk mengabadikan momen penting Anda
                                dengan sudut pandang yang segar, sinematik, dan
                                penuh cerita.
                            </p>
                            <p className="text-[#1e1c4c]/90">
                                Mulai dari dokumentasi event korporat, produksi
                                music video, hingga perayaan personal yang
                                hangat, kami percaya bahwa setiap momen memiliki
                                emosi unik yang layak diceritakan dengan detail
                                visual terbaik.
                            </p>
                            <p className="pt-1 text-lg sm:text-xl font-bold text-[#1e1c4c]">
                                So,{" "}
                                <span className="underline decoration-[#1e1c4c]/40 decoration-2 underline-offset-4">
                                    let&apos;s make a story with us!
                                </span>
                            </p>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
