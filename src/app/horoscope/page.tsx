import ZodiacGrid from "@/components/horoscope/ZodiacGrid";
import { Star } from "lucide-react";

export default function HoroscopePage() {
    return (
        <div className="min-h-screen pt-24 pb-20 relative">
            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                        <Star className="w-4 h-4" />
                        <span>The Astrological Circle</span>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-heading font-bold text-foreground mb-6">
                        Choose Your Cosmic Path
                    </h1>

                    <p className="text-lg text-foreground/70 font-sans">
                        Select your celestial archetype to consult the Horoscope Agent.
                        Detailed readings and AI-guided insights are available exclusively for the community.
                    </p>
                </div>

                <ZodiacGrid />
            </div>
        </div>
    );
}
