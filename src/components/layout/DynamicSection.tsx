"use client";

import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { auth, googleProvider, isFirebaseConfigured } from "@/lib/firebase";
import { signInWithPopup } from "firebase/auth";
import GlobalChat from "@/components/community/GlobalChat";

export default function DynamicSection() {
    const { user, loading } = useAuth();

    // Map Firebase auth to our layout state
    // We will assume normal logged_in means 'LOGGED_IN' for now. We can add custom claims later for 'PREMIUM'.
    const authState: string = loading ? 'LOADING' : user ? 'LOGGED_IN' : 'GUEST';

    const handleSignIn = async () => {
        if (!isFirebaseConfigured || !auth || !googleProvider) {
            console.error("Firebase auth is not configured.");
            return;
        }

        try {
            await signInWithPopup(auth, googleProvider);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <section className="py-20 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2" />

            <div className="container mx-auto relative z-10 px-4">
                <div className="flex flex-col lg:flex-row gap-12 items-center">

                    {/* Left Side: Dynamic CTA (70%) */}
                    <div className="w-full lg:w-[65%]">
                        {authState === 'LOADING' && (
                            <div className="h-48 flex items-center justify-center animate-pulse text-primary font-medium">
                                Sensing cosmic presence...
                            </div>
                        )}
                        {authState === 'GUEST' && (
                            <div className="max-w-xl relative z-10">
                                <span className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-semibold mb-6 border border-primary/30">
                                    Join the Community
                                </span>
                                <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6 leading-tight">
                                    Unlock Your Feline Potential
                                </h2>
                                <p className="text-lg text-foreground/70 mb-8 font-sans">
                                    Create your Profile, discover your true cat-sign, and gain access to premium mystical tools and daily personalized horoscopes.
                                </p>
                                <button
                                    onClick={handleSignIn}
                                    className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-primary/90 transition-all cat-glow flex items-center gap-2 group"
                                >
                                    Sign Up Now <Sparkles className="w-5 h-5 group-hover:scale-110" />
                                </button>
                            </div>
                        )}

                        {authState === 'LOGGED_IN' && (
                            <div className="max-w-xl relative z-10">
                                <span className="inline-block px-3 py-1 rounded-full bg-secondary/20 text-secondary text-sm font-semibold mb-6 border border-secondary/30">
                                    Welcome Back
                                </span>
                                <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6 leading-tight">
                                    Take Esoterea With You
                                </h2>
                                <p className="text-lg text-foreground/70 mb-8 font-sans">
                                    Never miss a cosmic alignment. Download our app for real-time notifications when the stars align in your favor.
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    <button className="bg-foreground text-background px-8 py-4 rounded-xl font-bold hover:bg-foreground/90 transition-all flex items-center gap-3">
                                        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91 1.65.17 3.01.8 3.88 2.05-3.4 2-2.9 6.84.44 8.21-.6 1.48-1.25 2.96-2.03 4.41H18.71z" /><path d="M15.25 6.07c.86-1.04 1.44-2.49 1.28-3.92-1.22.05-2.73.82-3.6 1.86-.78.93-1.42 2.41-1.23 3.82 1.36.11 2.68-.72 3.55-1.76V6.07z" /></svg>
                                        App Store
                                    </button>
                                    <button className="bg-surface border border-border text-foreground px-8 py-4 rounded-xl font-bold hover:border-primary transition-all flex items-center gap-3">
                                        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M3.6 20.3L15.9 8 3.6 20.3zM2.5 19.8l13-13.4L0 3.2V21l2.5-1.2zM16.5 7.4s-.1-.1-.1-.1L3.5 1l9.4 9.4 3.6-3s0 0 0 0zM16.4 7.5L4.1 19.8l10.5-10.5 1.8-1.8z" fill="#000" fillOpacity=".1" /><path d="M1.3 22l14.4-14.4 3.6 2 2.6 1.4c1.1.6 1.1 1.6 0 2.2L3.6 23.3l-2.3-1.3z" fill="url(#a)" /><path d="M1.3 2L15.7 16.4l6.2-3.4c1.1-.6 1.1-1.6 0-2.2L1.3 2z" fill="url(#b)" /><path d="M1.3 22L15.7 7.6 1.3 2" fill="url(#c)" /></svg>
                                        Google Play
                                    </button>
                                </div>
                            </div>
                        )}

                        {authState === 'PREMIUM' && (
                            <div className="max-w-xl relative z-10">
                                <span className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-secondary to-primary text-white text-sm font-semibold mb-6 shadow-lg shadow-primary/20">
                                    Premium Access Active
                                </span>
                                <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6 leading-tight">
                                    Your Cosmic Dashboard
                                </h2>
                                <p className="text-lg text-foreground/70 mb-8 font-sans">
                                    Welcome to the inner sanctum. Your highly personalized daily readings, tarot spreads, and dream interpretations are ready.
                                </p>
                                <div className="grid grid-cols-2 gap-4">
                                    <Link href="/horoscope" className="bg-surface border border-border p-4 rounded-xl flex items-center justify-between group hover:border-primary transition-all">
                                        <span className="font-medium text-foreground">Readings</span>
                                        <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                    <Link href="/games" className="bg-surface border border-border p-4 rounded-xl flex items-center justify-between group hover:border-primary transition-all">
                                        <span className="font-medium text-foreground">Mini Games</span>
                                        <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Side: Global Chat (35%) */}
                    <div className="w-full lg:w-[35%]">
                        <GlobalChat />
                    </div>

                </div>
            </div>
        </section>
    );
}
