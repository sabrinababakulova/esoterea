"use client";

import Link from "next/link";
import { useState } from "react";
import { Sparkles, Menu, LogOut, X } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { auth, googleProvider, isFirebaseConfigured } from "@/lib/firebase";
import { signInWithPopup, signOut } from "firebase/auth";

export default function Header() {
    const { user, loading } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleSignIn = async () => {
        if (!isFirebaseConfigured || !auth || !googleProvider) {
            console.error("Firebase auth is not configured.");
            return;
        }

        try {
            await signInWithPopup(auth, googleProvider);
        } catch (error) {
            console.error("Manual Sign-in failed:", error);
        }
    };

    return (
        <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo and Site Name */}
                <Link href="/" className="flex items-center gap-2 group">
                    <Sparkles className="h-6 w-6 text-primary group-hover:text-secondary transition-colors" />
                    <span className="font-heading font-bold text-xl tracking-tight text-foreground">
                        Esoterea
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-6">
                    <Link href="/horoscope" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                        Horoscope
                    </Link>
                    <div className="relative group cursor-not-allowed">
                        <span className="text-sm font-medium text-foreground/50">Dream Interpretation</span>
                        <span className="absolute -top-3 -right-4 text-[10px] bg-primary/20 text-primary px-1.5 rounded-full">Dev</span>
                    </div>
                    <div className="relative group cursor-not-allowed">
                        <span className="text-sm font-medium text-foreground/50">Palm Reading</span>
                        <span className="absolute -top-3 -right-4 text-[10px] bg-primary/20 text-primary px-1.5 rounded-full">Dev</span>
                    </div>
                    <Link href="/games" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                        Games
                    </Link>
                    <Link href="/news" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                        News
                    </Link>
                </nav>

                {/* Authentication State */}
                <div className="flex items-center gap-4">
                    {!loading && (
                        <>
                            {user ? (
                                <div className="hidden md:flex items-center gap-4">
                                    <span className="text-sm text-foreground/80 font-medium hidden lg:inline-block">
                                        {user.displayName?.split(" ")[0] || "Mystic"}
                                    </span>
                                    <button
                                        onClick={() => auth && signOut(auth)}
                                        className="p-2 text-foreground/60 hover:text-primary transition-colors bg-surface rounded-full border border-border"
                                        title="Sign Out"
                                    >
                                        <LogOut className="w-4 h-4" />
                                    </button>
                                </div>
                            ) : (
                                <button
                                    onClick={handleSignIn}
                                    className="hidden md:inline-flex items-center justify-center rounded-full bg-primary px-6 py-2 text-sm font-medium text-white cat-glow hover:bg-primary/90 transition-all"
                                >
                                    Sign In
                                </button>
                            )}
                        </>
                    )}


                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                        className="md:hidden p-2 text-foreground/80 hover:text-primary"
                        aria-label="Toggle mobile menu"
                    >
                        {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {isMobileMenuOpen && (
                <div className="md:hidden border-t border-border bg-surface/95 backdrop-blur-md">
                    <nav className="container mx-auto px-4 py-4 flex flex-col gap-3">
                        <Link href="/horoscope" className="text-sm font-medium text-foreground/90" onClick={() => setIsMobileMenuOpen(false)}>
                            Horoscope
                        </Link>
                        <Link href="/news" className="text-sm font-medium text-foreground/90" onClick={() => setIsMobileMenuOpen(false)}>
                            News
                        </Link>
                        <Link href="/games" className="text-sm font-medium text-foreground/90" onClick={() => setIsMobileMenuOpen(false)}>
                            Games
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}
