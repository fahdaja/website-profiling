type FloatingWhatsAppProps = {
    phoneNumber?: string;
    message?: string;
    label?: string;
};

// Ganti nomor default dengan nomor WhatsApp resmi HEYBooth (format internasional tanpa +)
const DEFAULT_WHATSAPP_NUMBER = "6281234567890";
const DEFAULT_MESSAGE =
    "Halo HEYBooth Kreatif! Saya tertarik dengan layanan foto & video, boleh minta info lebih lanjut?";

export default function FloatingWhatsApp({
    phoneNumber = DEFAULT_WHATSAPP_NUMBER,
    message = DEFAULT_MESSAGE,
    label = "Chat Sekarang!",
}: FloatingWhatsAppProps) {
    const waUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
        message
    )}`;

    return (
        <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat via WhatsApp"
            className="group fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-3 rounded-full border border-white/15 bg-[#1e1c4c] p-1.5 sm:pl-4 sm:pr-2 sm:py-2 text-sm font-bold text-white shadow-2xl shadow-black/30 transition-all duration-200 hover:-translate-y-1 hover:border-[#25D366]/60 hover:bg-[#25225c]"
        >
            <span className="hidden sm:inline tracking-tight">{label}</span>

            <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md shadow-[#25D366]/30 transition-transform duration-200 group-hover:scale-105">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 32 32"
                    fill="currentColor"
                    className="h-5 w-5"
                    aria-hidden="true"
                >
                    <path d="M16.002 3.2C8.932 3.2 3.2 8.932 3.2 16.002c0 2.256.59 4.458 1.712 6.4L3.1 28.9l6.678-1.752a12.74 12.74 0 006.224 1.616h.006c7.068 0 12.8-5.734 12.8-12.802 0-3.42-1.332-6.634-3.75-9.052A12.72 12.72 0 0016.002 3.2zm7.476 18.082c-.314.884-1.832 1.69-2.534 1.796-.646.098-1.464.138-2.362-.148-.544-.174-1.244-.404-2.142-.792-3.77-1.628-6.232-5.424-6.42-5.676-.188-.252-1.532-2.038-1.532-3.888s.97-2.758 1.314-3.134c.344-.376.752-.47 1.002-.47.25 0 .502.002.722.014.232.012.542-.088.848.646.314.754 1.066 2.604 1.16 2.792.094.188.156.408.032.66-.126.252-.188.408-.376.628-.188.22-.396.492-.564.66-.188.188-.384.392-.164.768.22.376.976 1.61 2.096 2.608 1.44 1.284 2.654 1.682 3.03 1.87.376.188.596.156.816-.094.22-.252.94-1.098 1.192-1.474.25-.376.502-.314.846-.188.344.126 2.192 1.034 2.568 1.222.376.188.626.282.72.44.094.156.094.91-.22 1.794z" />
                </svg>
            </span>
        </a>
    );
}
