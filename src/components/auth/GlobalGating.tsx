"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/AuthContext";
import { auth, googleProvider, isFirebaseConfigured } from "@/lib/firebase";
import { signInWithPopup } from "firebase/auth";
import { Sparkles, X } from "lucide-react";

export default function GlobalGating() {
    const { user, loading } = useAuth();
    const [showPopup, setShowPopup] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (loading || user || showPopup) return;

            // Check if closed in last hour
            const closedAt = localStorage.getItem("gatingClosedAt");
            if (closedAt) {
                const timePassed = Date.now() - parseInt(closedAt, 10);
                if (timePassed < 60 * 60 * 1000) {
                    return; // Less than an hour passed since closed
                }
            }

            // Trigger popup if scrolled more than 30% of the page
            const scrollPosition = window.scrollY;
            const windowHeight = window.innerHeight;
            const docHeight = document.documentElement.scrollHeight;

            if (scrollPosition > (docHeight - windowHeight) * 0.3) {
                setShowPopup(true);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [loading, user, showPopup]);

    const handleSignIn = async () => {
        if (!isFirebaseConfigured || !auth || !googleProvider) {
            console.error("Firebase auth is not configured.");
            return;
        }

        try {
            await signInWithPopup(auth, googleProvider);
            setShowPopup(false);
        } catch (error) {
            console.error("Sign-in failed:", error);
        }
    };

    const handleClose = () => {
        setShowPopup(false);
        localStorage.setItem("gatingClosedAt", Date.now().toString());
    };

    // Don't render anything if loading, logged in, or explicitly closed
    if (loading || user || !showPopup) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-sm p-4 animate-in fade-in duration-300">
            <div className="cat-frame bg-surface w-full max-w-md p-8 relative shadow-2xl">
                <button
                    onClick={handleClose}
                    className="absolute top-4 right-4 text-foreground/50 hover:text-foreground transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-6">
                        <Sparkles className="w-8 h-8 text-primary" />
                    </div>

                    <h2 className="text-2xl font-heading font-bold text-foreground mb-3">
                        Join Esoterea
                    </h2>
                    <p className="text-foreground/70 mb-8 font-sans">
                        Sign in to unlock your personalized cosmic profile, daily horoscopes, and community access.
                    </p>

                    <button
                        onClick={handleSignIn}
                        className="w-full bg-white text-black font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-100 transition-colors"
                    >
                        {/* Minimalist Google SVG icon */}
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                        </svg>
                        Continue with Google
                    </button>
                </div>
            </div>
        </div>
    );
}
