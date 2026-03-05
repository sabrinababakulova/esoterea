"use client";

import { ZODIAC_SIGNS } from "@/lib/zodiacData";
import { useAuth } from "@/lib/AuthContext";
import { useRouter } from "next/navigation";
import { Lock, Sparkles } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

export default function ZodiacGrid() {
    const { user } = useAuth();
    const router = useRouter();
    const [gatingMessage, setGatingMessage] = useState("");

    const handleSignClick = (signId: string) => {
        if (user) {
            setGatingMessage("");
            router.push(`/horoscope/${signId}`);
        } else {
            setGatingMessage("Please sign in to read detailed horoscopes and access the Cosmic Agent.");
        }
    };

    return (
        <div>
            {gatingMessage && (
                <div className="mb-4 rounded-xl border border-primary/40 bg-primary/10 px-4 py-3 text-sm text-primary">
                    {gatingMessage}
                </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {ZODIAC_SIGNS.map((sign) => (
                <div
                    key={sign.id}
                    className="cat-frame group relative h-72 overflow-hidden cursor-pointer"
                    onClick={() => handleSignClick(sign.id)}
                >
                    {/* Card Background / Visual Representation */}
                    <div className="absolute inset-0 bg-surface flex flex-col items-center justify-center transition-transform duration-500 group-hover:scale-105">
                        {sign.imagePath ? (
                            <>
                                <Image
                                    src={sign.imagePath}
                                    alt={`${sign.name} Cat Tarot`}
                                    fill
                                    className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent opacity-90 group-hover:opacity-60 transition-opacity" />
                            </>
                        ) : (
                            <span className="text-6xl mb-4 filter drop-shadow-[0_0_15px_rgba(157,114,255,0.5)]">
                                <div className="text-8xl opacity-10">{sign.symbol}</div>
                            </span>
                        )}
                    </div>

                    {/* Base Info (Always visible, slides up on hover) */}
                    <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-background via-background/80 to-transparent transform transition-transform duration-300 group-hover:-translate-y-24">
                        <div className="flex items-center justify-between mb-1">
                            <h3 className="font-heading font-bold text-2xl text-foreground">
                                {sign.name}
                            </h3>
                            <span className="text-xl text-primary">{sign.symbol}</span>
                        </div>
                        <p className="text-sm font-medium text-primary/80">{sign.dates}</p>
                    </div>

                    {/* Hover Content (Revealed on hover) */}
                    <div className="absolute inset-x-0 -bottom-full group-hover:bottom-0 p-6 bg-surface h-24 flex flex-col justify-between transition-all duration-300 border-t border-border">
                        <p className="text-xs text-foreground/80 line-clamp-2 mb-2">
                            {sign.shortDescription}
                        </p>

                        <div className="flex items-center justify-between mt-auto">
                            <span className="text-xs font-semibold text-primary uppercase tracking-wider flex items-center gap-1">
                                See More <Sparkles className="w-3 h-3" />
                            </span>

                            {!user && (
                                <span className="text-[10px] bg-background border border-border px-2 py-0.5 rounded-full text-foreground/50 flex items-center gap-1">
                                    <Lock className="w-3 h-3" /> Sign-in Required
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            ))}
            </div>
        </div>
    );
}
