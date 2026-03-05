import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full bg-surface mt-auto">
            <div className="container mx-auto px-4 py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

                    {/* Brand Column */}
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2">
                            <Sparkles className="h-5 w-5 text-primary" />
                            <span className="font-heading font-bold text-lg text-foreground">
                                Esoterea
                            </span>
                        </div>
                        <p className="text-sm text-foreground/60 leading-relaxed max-w-xs">
                            Your premium, mystical destination for cosmic horoscopes, deep interpretations, and interactive celestial experiences.
                        </p>
                    </div>

                    {/* Links Column 1 */}
                    <div className="flex flex-col gap-3">
                        <h4 className="font-heading font-semibold text-foreground mb-1">Mysticism</h4>
                        <Link href="/horoscope" className="text-sm text-foreground/60 hover:text-primary transition-colors">Daily Horoscope</Link>
                        <Link href="/dream-interpretation" className="text-sm text-foreground/60 hover:text-primary transition-colors">Dream Interpretation (Dev)</Link>
                        <Link href="/palm-reading" className="text-sm text-foreground/60 hover:text-primary transition-colors">Palm Reading (Dev)</Link>
                    </div>

                    {/* Links Column 2 */}
                    <div className="flex flex-col gap-3">
                        <h4 className="font-heading font-semibold text-foreground mb-1">Community</h4>
                        <Link href="/news" className="text-sm text-foreground/60 hover:text-primary transition-colors">Cosmic News</Link>
                        <Link href="/chat" className="text-sm text-foreground/60 hover:text-primary transition-colors">Global Chat</Link>
                        <Link href="/games" className="text-sm text-foreground/60 hover:text-primary transition-colors">Cosmic Games</Link>
                    </div>

                    {/* Links Column 3 */}
                    <div className="flex flex-col gap-3">
                        <h4 className="font-heading font-semibold text-foreground mb-1">Support</h4>
                        <Link href="/feedbacks" className="text-sm text-foreground/60 hover:text-primary transition-colors">Feedback & Suggestions</Link>
                        <Link href="/faq" className="text-sm text-foreground/60 hover:text-primary transition-colors">FAQ</Link>
                        <Link href="/rules" className="text-sm text-foreground/60 hover:text-primary transition-colors">House Rules</Link>
                    </div>

                </div>

                <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-t border-border mt-12 pt-8 text-sm text-foreground/50">
                    <p>© {currentYear} Esoterea. All rights reserved.</p>
                    <div className="flex gap-4">
                        <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
