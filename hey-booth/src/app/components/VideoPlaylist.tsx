"use client";

import { useState, useRef, useEffect } from "react";

const VIDEOS = [
    "/videos/golf-mandiri.webm",
    "/videos/mv-andreas.webm",
    "/videos/teaser-ultah.webm"
];

const MAX_DURATION = 3;

export default function VideoPlaylist() {

    const [currentIndex, setCurrentIndex] = useState(0);
    const videoRef = useRef<HTMLVideoElement | null > (null);

    const nextVideo = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % VIDEOS.length);
    }

    const handleTimeUpdate = () => {
        const video = videoRef.current;
        if (video && video.currentTime >= MAX_DURATION) {
            nextVideo();
        }
    }

    useEffect(() => {
        const video = videoRef.current;
        if (video) {
            video.currentTime = 0;
            video.play().catch(() => {});
        }
    }, [currentIndex]);

    return (
        <div className="h-full w-full">
            <video
                className="h-full w-full object-cover"
                preload="auto"
                src={VIDEOS[currentIndex]}
                ref={videoRef}
                onTimeUpdate={handleTimeUpdate}
                autoPlay
                muted
                playsInline
                onEnded={nextVideo}
            />
        </div>
    );
}