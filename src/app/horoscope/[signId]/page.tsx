import { notFound } from "next/navigation";
import { ZODIAC_SIGNS } from "@/lib/zodiacData";
import AgentChat from "@/components/horoscope/AgentChat";
import { Sparkles, History } from "lucide-react";
import Image from "next/image";

export default function ZodiacDetailsPage({ params }: { params: { signId: string } }) {
    const { signId } = params;
    const sign = ZODIAC_SIGNS.find(s => s.id === signId);

    if (!sign) {
        notFound();
    }

    // Generate a mock detailed description for aesthetic purposes
    const detailedDescription = `
    The celestial energies of ${sign.name} vibrate deeply within the cosmic paw-prints of destiny. 
    As a ${sign.element} sign, your natural inclinations draw you toward specific frequencies in the ethereal realm.
    This lunar cycle brings a profound shift in your daily zoomies, urging you to focus your energy on productive naps
    and decisive treat-negotiations. Let the stars guide your whiskers as you navigate the complex social dynamics of the pride.
  `;

    return (
        <div className="flex-1 container mx-auto px-4 py-12">

            {/* 2-Column Layout */}
            <div className="flex flex-col lg:flex-row gap-8 min-h-[70vh]">

                {/* Left Column: Sign Details */}
                <div className="lg:w-1/2 flex flex-col gap-8">

                    <div className="cat-frame p-8 sm:p-12 relative overflow-hidden bg-gradient-to-br from-surface to-background min-h-[500px]">
                        {/* Thematic Background Image */}
                        {sign.imagePath && (
                            <div className="absolute inset-0 opacity-15 pointer-events-none mix-blend-screen">
                                <Image src={sign.imagePath} alt={sign.name} fill className="object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-b from-background/40 to-background/90" />
                            </div>
                        )}

                        <div className="relative z-10">
                            <div className="absolute top-0 right-0 text-8xl opacity-10 pointer-events-none">{sign.symbol}</div>

                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold mb-6 border border-primary/30 uppercase tracking-widest mt-4">
                                {sign.element} Sign
                            </div>

                            <h1 className="text-5xl md:text-7xl font-heading font-bold text-foreground mb-2 drop-shadow-md">
                                {sign.name}
                            </h1>
                            <p className="text-xl text-primary font-medium mb-8 flex items-center gap-2 drop-shadow-sm">
                                {sign.dates} <Sparkles className="w-5 h-5 text-secondary" />
                            </p>

                            <div className="prose prose-invert prose-purple max-w-none">
                                <h3 className="text-2xl font-heading text-foreground mb-4">Cosmic Overview</h3>
                                <p className="text-foreground/80 leading-relaxed font-sans text-lg">
                                    {detailedDescription}
                                </p>

                                <div className="mt-8 p-6 bg-surface-hover/50 rounded-2xl border border-border">
                                    <h4 className="text-lg font-heading font-semibold text-foreground mb-3 flex items-center gap-2">
                                        <History className="w-5 h-5 text-primary" /> Elemental Traits
                                    </h4>
                                    <p className="text-sm text-foreground/70 leading-relaxed">
                                        As a {sign.element} sign, you share the fundamental building blocks of the universe.
                                        This grants you unique perceptive abilities in the energetic spectrum.
                                        Consult the Cosmic Agent to learn how to harness these traits today.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Right Column: Horoscope Agent Chat */}
                <div className="lg:w-1/2 flex flex-col">
                    <AgentChat initialSign={sign} />
                </div>

            </div>
        </div>
    );
}
