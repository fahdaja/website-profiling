import VideoPlaylist from "@/app/components/VideoPlaylist";

export default function Home() {
    return (
        <section className="relative h-screen w-full overflow-hidden bg-[#1e1c4c]">
            {/* Background Video with subtle cinematic zoom-out settle */}
            <div className="animate-hero-video absolute inset-0 h-full w-full">
                <VideoPlaylist />
            </div>

            {/* Soft neutral cinematic overlay — nyaman di mata, warna video tetap natural */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"
            />

            {/* Hero Content */}
            <div className="relative z-10 mx-auto flex h-full w-full flex-col items-center justify-center px-6 text-center text-white sm:items-start sm:px-10 sm:text-left lg:pl-[300px]">
                <div className="max-w-5xl">
                    <span
                        style={{ animationDelay: "1.35s" }}
                        className="animate-hero-up font-brand inline-flex items-center gap-2 px-2 py-1.5 text-xs sm:text-sm lg:text-4xl font-bold uppercase tracking-[0.2em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]"
                    >
                        HEYBooth Kreatif
                    </span>

                    <h1
                        style={{ animationDelay: "1.52s" }}
                        className="animate-hero-up text-4xl sm:text-6xl lg:text-[80px] font-bold tracking-tight leading-[1.08] text-[#15a8d6] drop-shadow-[0_2px_16px_rgba(0,0,0,0.65)]"
                    >
                        Make a Story{" "}
                        <span className="text-[#15a8d6]"><i>with</i> Us</span>
                    </h1>

                    <p
                        style={{ animationDelay: "1.7s" }}
                        className="animate-hero-up mx-auto sm:mx-0 max-w-3xl text-base sm:text-lg lg:text-2xl font-medium leading-relaxed text-white/90 drop-shadow-[0_1px_10px_rgba(0,0,0,0.65)] pt-7 pb-4"
                    >
                        Temukan keajaiban yang tak terlupakan dalam mengabadikan
                        momen berharga Anda bersama HEYBooth Studio.
                    </p>

                    <div
                        style={{ animationDelay: "1.88s" }}
                        className="animate-hero-up flex flex-wrap items-center justify-center sm:justify-start gap-4 pt-2"
                    >
                        <a
                            href="#portfolio"
                            className="rounded-md bg-[#15a8d6] px-10 py-3 text-sm sm:text-base lg:text-[23px] font-medium text-[#1e1c4c] shadow-lg shadow-[#1e1c4c]/40 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#1ec0f2]"
                        >
                            Portfolio
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
