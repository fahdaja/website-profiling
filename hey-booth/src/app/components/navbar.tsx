"use client";

import Image from "next/image";
import { useEffect, useState, useRef } from "react";

const NAV_ITEMS = [
    { label: "Tentang Kami", href: "#tentang-kami" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Service", href: "#service" },
    { label: "Workflow", href: "#workflow" },
    { label: "Contact Us", href: "#contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [visible, setVisible] = useState(true);
    const [menuOpen, setMenuOpen] = useState(false);
    const lastScrollY = useRef(0)

    useEffect(() => {
        const onScroll = () => {
    const currentY = window.scrollY;
    setScrolled(currentY > 24);

    if (currentY < 80) {
        setVisible(true);
        lastScrollY.current = currentY;
        return;
    }

    if (Math.abs(currentY - lastScrollY.current) < 8) return;

    if (currentY > lastScrollY.current) {
        setVisible(false);
    } else {
        setVisible(true);
    }

    lastScrollY.current = currentY;
};
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
    className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        visible || menuOpen ? "translate-y-0" : "-translate-y-full"
    } ${
        scrolled || menuOpen
            ? "bg-[#1e1c4c]/85 backdrop-blur-md border-b border-white/10 shadow-lg shadow-[#1e1c4c]/20"
            : "bg-gradient-to-b from-[#1e1c4c]/65 via-[#1e1c4c]/25 to-transparent"
    }`}
>
            <nav className="mx-auto flex w-full max-w-full items-center justify-between px-6 py-4 sm:px-10 lg:px-25">
                <a
                    href="#"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex items-center transition-transform duration-200 hover:scale-105"
                >
                    <Image
                        src="/images/Logo-heybooth-light.png"
                        alt="HEYBooth Kreatif"
                        width={220}
                        height={86}
                        priority
                        className="h-9 sm:h-11 w-auto object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
                    />
                </a>

                {/* Desktop Navigation */}
                <ul className="hidden md:flex items-center gap-x-6 text-sm font-semibold sm:text-base">
                    {NAV_ITEMS.map((item) => (
                        <li key={item.label}>
                            {item.label === "Contact Us" ? (
                                <a
                                    href={item.href}
                                    className="inline-block rounded-md bg-[#15a8d6] px-5 py-2 font-bold text-[#1e1c4c] shadow-md shadow-[#1e1c4c]/30 transition-all duration-200 hover:bg-[#1ec0f2]"
                                >
                                    {item.label}
                                </a>
                            ) : (

                                <a
                                    href={item.href}
                                    className="relative text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.75)] transition-colors duration-200 hover:text-[#15a8d6] after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-[#15a8d6] after:transition-all after:duration-200 hover:after:w-full"
                                >
                                    {item.label}
                                </a>
                            )}
                        </li>
                    ))}
                </ul>

                {/* Mobile Hamburger Button */}
                <button
                    type="button"
                    aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((prev) => !prev)}
                    className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.75)] transition-colors hover:bg-white/10 hover:text-[#15a8d6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#15a8d6]"
                >
                    <span className="relative flex h-5 w-6 flex-col items-center justify-between">
                        <span
                            className={`block h-0.5 w-6 rounded-full bg-current transition-all duration-300 ${menuOpen ? "translate-y-[9px] rotate-45" : ""
                                }`}
                        />
                        <span
                            className={`block h-0.5 w-6 rounded-full bg-current transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""
                                }`}
                        />
                        <span
                            className={`block h-0.5 w-6 rounded-full bg-current transition-all duration-300 ${menuOpen ? "-translate-y-[9px] -rotate-45" : ""
                                }`}
                        />
                    </span>
                </button>
            </nav>

            {/* Mobile Dropdown Menu */}
            <div
                className={`md:hidden grid transition-all duration-300 ease-in-out ${menuOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0 pointer-events-none"
                    }`}
            >
                <div className="overflow-hidden">
                    <ul className="flex flex-col gap-1 px-6 pb-5 pt-2 border-t border-white/10">
                        {NAV_ITEMS.map((item) => (
                            <li key={item.label}>
                                {item.label === "Contact Us" ? (
                                    <a
                                        href={item.href}
                                        onClick={() => setMenuOpen(false)}
                                        className="mt-2 block rounded-full bg-[#15a8d6] px-5 py-3 text-center text-base font-bold text-[#1e1c4c] shadow-md shadow-[#1e1c4c]/30 transition-colors duration-200 hover:bg-[#1ec0f2]"
                                    >
                                        {item.label}
                                    </a>
                                ) : (
                                    <a
                                        href={item.href}
                                        onClick={() => setMenuOpen(false)}
                                        className="block rounded-xl px-4 py-3 text-base font-semibold text-white transition-colors duration-200 hover:bg-white/10 hover:text-[#15a8d6]"
                                    >
                                        {item.label}
                                    </a>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </header>
    );
}
