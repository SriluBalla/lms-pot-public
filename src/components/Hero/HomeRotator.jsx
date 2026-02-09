import { useState, useEffect, useCallback } from "react";
import HeroFull from "@hero/HeroFull";
import ButtonNav from "@components/Button/ButtonNav";
import "@styles/Hero/Rotator.css";

export default function HomeRotator({ slides = [], interval = 7000 }) {
    const [index, setIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);

    const goNext = useCallback(() => {
        setIndex((prev) => (prev + 1) % slides.length);
    }, [slides.length]);

    const goPrev = useCallback(() => {
        setIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    }, [slides.length]);

    // Handle manual navigation: Pause briefly or reset timer
    const handleManualNav = (action) => {
        if (action === "next") goNext();
        if (action === "prev") goPrev();
        setIsPlaying(false); // Stop auto-play so user can read the selected concept
    };

    useEffect(() => {
        if (!isPlaying || slides.length <= 1) return;
        const timer = setInterval(goNext, interval);
        return () => clearInterval(timer);
    }, [isPlaying, interval, goNext, slides.length]);

    if (!slides.length) return null;

    return (
        <div
            className="rotator-wrapper"
            onMouseEnter={() => setIsPlaying(false)}
            onMouseLeave={() => setIsPlaying(true)}
        >
            {/* Side Navigation Arrows */}
            <button
                className="nav-arrow left"
                onClick={() => handleManualNav("prev")}
                aria-label="Previous Slide"
            >
                &#10094;
            </button>
            <button
                className="nav-arrow right"
                onClick={() => handleManualNav("next")}
                aria-label="Next Slide"
            >
                &#10095;
            </button>

            {slides.map((slide, i) => (
                <div
                    key={slide.id || i}
                    className={`rotator-item ${i === index ? "active" : ""}`}
                    aria-hidden={i !== index}
                >
                    <HeroFull
                        title={slide.title}
                        subtitle={slide.subtitle}
                        imageSrc={slide.imageSrc}
                        imageAlt={slide.imageAlt}
                    >
                        <div className="hfb-actions">
                            <a
                                id={slide.id}
                                href={slide.ctaLink}
                                className="button hero-cta-button"
                            >
                                {slide.ctaText}
                            </a>
                        </div>
                    </HeroFull>
                </div>
            ))}

            {/* Bottom Bubbles */}
            <div className="rotator-bubbles">
                {slides.map((_, i) => (
                    <button
                        key={i}
                        className={`bubble ${i === index ? "active" : ""}`}
                        onClick={() => {
                            setIndex(i);
                            setIsPlaying(false);
                        }}
                        aria-label={`Go to slide ${i + 1}`}
                    />
                ))}
            </div>
        </div>
    );
}