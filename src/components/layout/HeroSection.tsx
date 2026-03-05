"use client";

import { Sparkles, Moon, Sun } from "lucide-react";
import Image from "next/image";

export default function HeroSection() {
    return (
        <section className="relative w-full min-h-[70vh] flex flex-col items-center justify-center overflow-hidden py-20">

            {/* Background Visualization Container - Bookshelf Tarot Array */}
            <div className="absolute inset-x-0 bottom-0 top-0 z-0 overflow-hidden pointer-events-auto flex items-end justify-center px-4 md:px-10 opacity-80">
                <div className="relative w-full max-w-[1400px] h-[60vh] flex items-end justify-center gap-[-2rem] md:gap-[-4rem]">
                    {[
                        { id: 1, src: "/images/zodiac_aries.png" },
                        { id: 2, src: "/images/zodiac_taurus.png" },
                        { id: 3, src: "/images/zodiac_gemini.png" },
                        { id: 4, src: "/images/zodiac_cancer.png" },
                        { id: 5, src: "/images/zodiac_leo.png" },
                        { id: 6, src: "/images/zodiac_virgo.png" },
                        { id: 7, src: "/images/zodiac_libra.png" },
                        { id: 8, src: "/images/zodiac_scorpio.png" },
                        { id: 9, src: "/images/zodiac_sagittarius.png" },
                        { id: 10, src: "/images/zodiac_capricorn.png" },
                        { id: 11, src: "/images/zodiac_aquarius.png" },
                        { id: 12, src: "/images/zodiac_pisces.png" },
                    ].map((card, idx) => (
                        <div
                            key={card.id}
                            className="relative w-[15%] min-w-[120px] md:min-w-[180px] aspect-[2/3] rounded-t-3xl overflow-hidden shadow-2xl transition-all duration-500 ease-out hover:z-50 hover:-translate-y-16 hover:shadow-[0_0_50px_rgba(157,114,255,0.8)] group border-x-2 border-t-2 border-primary/20 hover:border-primary/60 cursor-pointer origin-bottom"
                            style={{
                                marginLeft: idx === 0 ? '0' : '-8%',
                                zIndex: idx,
                                transform: `translateY(${Math.abs(idx - 5.5) * 10}px)`
                            }}
                        >
                            <Image
                                src={card.src}
                                alt="Cosmic Tarot"
                                fill
                                className="object-cover brightness-50 group-hover:brightness-90 transition-all duration-500"
                            />
                            {/* Mystical overlay that never fully disappears */}
                            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-primary/30 group-hover:to-primary/10 transition-colors pointer-events-none mix-blend-overlay" />
                        </div>
                    ))}
                </div>
            </div>

            {/* Decorative atmospheric glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[100px] z-0 pointer-events-none" />

            {/* Content */}
            <div className="container mx-auto relative z-10 px-4 text-center mt-10 md:mt-0">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border text-primary text-sm font-medium mb-8">
                    <Moon className="w-4 h-4" />
                    <span>The celestial cosmic alignments</span>
                    <Sun className="w-4 h-4 text-secondary" />
                </div>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-foreground mb-6 leading-tight tracking-tight drop-shadow-md">
                    Discover Your <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                        Cosmic Destiny
                    </span>
                </h1>

                <p className="max-w-2xl mx-auto text-lg md:text-xl text-foreground/80 mb-10 leading-relaxed font-sans font-medium drop-shadow-sm">
                    Welcome to Esoterea, the premium mystical hub. Uncover daily horoscopes, global cosmic insights, and connect with the ethereal feline energy.
                </p>

                <button className="group relative inline-flex items-center justify-center bg-primary text-white font-semibold px-8 py-4 rounded-full text-lg overflow-hidden transition-all hover:scale-105 cat-glow shadow-xl">
                    <span className="relative z-10 flex items-center gap-2">
                        Read Today&apos;s Horoscope
                        <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                    </span>
                </button>
            </div>

        </section>
    );
}
