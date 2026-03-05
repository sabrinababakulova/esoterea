"use client";

import { useState, useEffect } from "react";
import { ZodiacSign, ZODIAC_SIGNS } from "@/lib/zodiacData";
import { useAuth } from "@/lib/AuthContext";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { Bot, Send, Sparkles, AlertCircle, Clock } from "lucide-react";

type AgentState = "GREETING" | "SELECT_SIGN" | "SELECT_SCOPE" | "GENERATING" | "RESULT";
type Scope = "Daily" | "Weekly" | "Monthly" | null;

interface CooldownState {
    Daily: number | null;
    Weekly: number | null;
    Monthly: number | null;
}

const ONE_DAY_MS = 24 * 60 * 60 * 1000;
const ONE_WEEK_MS = 7 * ONE_DAY_MS;
const ONE_MONTH_APPROX_MS = 30 * ONE_DAY_MS;

export default function AgentChat({ initialSign }: { initialSign?: ZodiacSign }) {
    const { user } = useAuth();

    const [agentState, setAgentState] = useState<AgentState>(initialSign ? "SELECT_SCOPE" : "GREETING");
    const [selectedSign, setSelectedSign] = useState<ZodiacSign | null>(initialSign || null);
    const [selectedScope, setSelectedScope] = useState<Scope>(null);
    const [generatedReading, setGeneratedReading] = useState("");
    const [readingContext, setReadingContext] = useState("");

    const [cooldowns, setCooldowns] = useState<CooldownState>({
        Daily: null,
        Weekly: null,
        Monthly: null,
    });

    const [loadingTimers, setLoadingTimers] = useState(true);

    // Fetch user cooldowns from Firestore
    useEffect(() => {
        if (!user || !isFirebaseConfigured || !db) {
            setLoadingTimers(false);
            return;
        }

        const firestore = db;

        const fetchCooldowns = async () => {
            try {
                const docRef = doc(firestore, "users", user.uid);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    const data = docSnap.data();
                    const now = new Date().getTime();

                    setCooldowns({
                        Daily: data.lastDailyUse > now ? data.lastDailyUse : null,
                        Weekly: data.lastWeeklyUse > now ? data.lastWeeklyUse : null,
                        Monthly: data.lastMonthlyUse > now ? data.lastMonthlyUse : null,
                    });
                }
            } catch (error) {
                console.error("Error fetching cooldowns:", error);
            } finally {
                setLoadingTimers(false);
            }
        };

        fetchCooldowns();
    }, [user]);

    // Calculate temporal context
    const getTemporalContext = (scope: Scope) => {
        const today = new Date();
        const dayOfWeek = today.getDay(); // 0 is Sunday, 5 is Friday
        const dateOfMonth = today.getDate();

        if (scope === "Daily") {
            return "for today's immediate cosmic weather";
        }

        if (scope === "Weekly") {
            if (dayOfWeek >= 5) { // Friday or later
                return "for the upcoming week";
            }
            return "for the current week";
        }

        if (scope === "Monthly") {
            if (dateOfMonth >= 25) { // Near end of month
                return "for the upcoming month";
            }
            return "for the current month";
        }
        return "";
    };

    const handleStart = () => setAgentState("SELECT_SIGN");

    const handleSignSelect = (sign: ZodiacSign) => {
        setSelectedSign(sign);
        setAgentState("SELECT_SCOPE");
    };

    const handleScopeSelect = async (scope: Scope) => {
        if (scope && cooldowns[scope]) return; // Block if cooling down

        setSelectedScope(scope);
        const context = getTemporalContext(scope);
        setReadingContext(context);
        setAgentState("GENERATING");

        // Calculate reset times
        const now = new Date().getTime();
        const futureTime =
            scope === "Daily"
                ? now + ONE_DAY_MS
                : scope === "Weekly"
                    ? now + ONE_WEEK_MS
                    : now + ONE_MONTH_APPROX_MS;

        // Optimistically update UI
        setCooldowns(prev => ({ ...prev, [scope as string]: futureTime }));

        // Persist to Firestore
        if (user && isFirebaseConfigured && db) {
            const firestore = db;
            try {
                const docRef = doc(firestore, "users", user.uid);
                await setDoc(docRef, {
                    [`last${scope}Use`]: futureTime
                }, { merge: true });
            } catch (error) {
                console.error("Error setting cooldown in Firestore:", error);
            }
        }

        // Mock API generation delay
        setTimeout(() => {
            setGeneratedReading(`The celestial alignment of the Moon in Scorpio brings immense clarity to ${selectedSign?.name} ${context}. You will find yourself drawn to high-vibrational resting spots, perhaps a sunbeam that entirely aligns with your aura. Trust your instincts when it comes to social interactions—your magnetic energy is peaking. Avoid unnecessary conflict regarding territorial boundaries. Focus your cosmic energy on internal peace, and you will manifest an abundance of joy and treats in the days to come. Let the stars guide your intuition!`);
            setAgentState("RESULT");
        }, 2500);
    };

    const resetAgent = () => {
        setAgentState("SELECT_SCOPE");
        setGeneratedReading("");
        setSelectedScope(null);
    };

    const renderTimer = (futureTime: number | null) => {
        if (!futureTime) return "Available";
        const diff = futureTime - new Date().getTime();
        if (diff <= 0) return "Available";

        const hours = Math.floor(diff / (1000 * 60 * 60));
        const days = Math.floor(hours / 24);

        if (days > 0) return `Resets in ${days}d ${hours % 24}h`;
        return `Resets in ${hours}h`;
    };

    return (
        <div className="cat-frame flex-1 bg-surface-hover/30 flex flex-col h-[600px] border-primary/20">
            {/* Header */}
            <div className="p-4 border-b border-border bg-surface/80 backdrop-blur-sm flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 text-primary">
                    <Bot className="w-5 h-5" />
                </div>
                <div>
                    <h3 className="font-heading font-bold text-foreground">Cosmic Guide AI</h3>
                    <p className="text-xs text-primary font-medium flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Apprenticing the Stars
                    </p>
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 custom-scrollbar relative">
                {(agentState === "GREETING" || agentState === "SELECT_SIGN") && (
                    <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-surface shrink-0 border border-border flex items-center justify-center text-primary">
                            <Bot className="w-4 h-4" />
                        </div>
                        <div className="bg-surface p-4 rounded-2xl rounded-tl-sm border border-border text-foreground/90 font-sans shadow-sm w-full">
                            <p>Greetings, celestial traveler. I am your cosmic guide. Which astral archetype shall we consult?</p>

                            {agentState === "GREETING" && (
                                <button
                                    onClick={handleStart}
                                    className="mt-4 px-4 py-2 bg-primary text-white rounded-full text-sm font-semibold hover:bg-primary/90 transition-colors"
                                >
                                    Choose a Sign
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {agentState === "SELECT_SIGN" && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 ml-12">
                        {ZODIAC_SIGNS.map(s => (
                            <button
                                key={s.id}
                                onClick={() => handleSignSelect(s)}
                                className="bg-background border border-border hover:border-primary text-foreground py-2 px-3 rounded-xl text-sm transition-all text-left flex items-center justify-between group"
                            >
                                <span>{s.name}</span>
                                <span className="text-primary opacity-50 group-hover:opacity-100">{s.symbol}</span>
                            </button>
                        ))}
                    </div>
                )}

                {selectedSign && agentState !== "GREETING" && agentState !== "SELECT_SIGN" && (
                    <>
                        <div className="flex gap-4 flex-row-reverse">
                            <div className="w-8 h-8 rounded-full bg-primary shrink-0 flex items-center justify-center text-white text-xs font-bold">
                                {user?.displayName?.charAt(0) || "U"}
                            </div>
                            <div className="bg-primary p-3 px-5 rounded-2xl rounded-tr-sm text-white font-sans shadow-sm">
                                I choose {selectedSign.name} {selectedSign.symbol}
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="w-8 h-8 rounded-full bg-surface shrink-0 border border-border flex items-center justify-center text-primary">
                                <Bot className="w-4 h-4" />
                            </div>
                            <div className="bg-surface p-4 rounded-xl rounded-tl-sm border border-border text-foreground/90 font-sans shadow-sm flex flex-col gap-4 w-full">
                                <p>Excellent choice. How deep into the cosmic weave would you like to peer?</p>

                                {agentState === "SELECT_SCOPE" && (
                                    <div className="flex flex-col gap-3 w-full mt-2">
                                        {loadingTimers ? (
                                            <div className="text-center text-primary text-sm py-4 animate-pulse">Syncing astrolabe...</div>
                                        ) : (
                                            (["Daily", "Weekly", "Monthly"] as Scope[]).map((scope) => {
                                                const isOnCooldown = !!cooldowns[scope!];
                                                return (
                                                    <button
                                                        key={scope}
                                                        onClick={() => handleScopeSelect(scope)}
                                                        disabled={isOnCooldown}
                                                        className={`w-full py-3 rounded-xl font-medium flex items-center justify-between px-4 border transition-all ${isOnCooldown
                                                            ? "bg-surface border-border text-foreground/40 cursor-not-allowed"
                                                            : "bg-primary/10 border-primary/30 text-primary hover:bg-primary hover:text-white"
                                                            }`}
                                                    >
                                                        <span>{scope} Reading</span>
                                                        <span className={`text-xs px-2 py-1 rounded flex items-center gap-1 border ${isOnCooldown
                                                            ? "bg-surface-hover/50 text-foreground/50 border-border"
                                                            : "bg-background/50 text-primary border-primary/20"
                                                            }`}>
                                                            {isOnCooldown && <Clock className="w-3 h-3" />}
                                                            {renderTimer(cooldowns[scope!])}
                                                        </span>
                                                    </button>
                                                );
                                            })
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </>
                )}

                {selectedScope && agentState !== "SELECT_SCOPE" && (
                    <div className="flex gap-4 flex-row-reverse">
                        <div className="w-8 h-8 rounded-full bg-primary shrink-0 flex items-center justify-center text-white text-xs font-bold">
                            {user?.displayName?.charAt(0) || "U"}
                        </div>
                        <div className="bg-primary p-3 px-5 rounded-2xl rounded-tr-sm text-white font-sans shadow-sm">
                            {selectedScope} Reading
                        </div>
                    </div>
                )}

                {agentState === "GENERATING" && (
                    <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-surface shrink-0 border border-border flex items-center justify-center text-primary">
                            <Sparkles className="w-4 h-4 animate-spin" />
                        </div>
                        <div className="bg-surface p-4 rounded-xl rounded-tl-sm border border-border text-foreground/70 font-sans shadow-sm flex items-center gap-2">
                            Synthesizing temporal data {readingContext}...
                            <span className="flex gap-1 ml-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce"></span>
                                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce delay-75"></span>
                                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce delay-150"></span>
                            </span>
                        </div>
                    </div>
                )}

                {agentState === "RESULT" && generatedReading && (
                    <div className="flex gap-4 mb-4">
                        <div className="w-8 h-8 rounded-full bg-surface shrink-0 border border-primary flex items-center justify-center text-primary cat-glow">
                            <Bot className="w-4 h-4" />
                        </div>
                        <div className="flex flex-col gap-3 w-full">
                            <div className="bg-surface p-5 rounded-xl rounded-tl-sm border border-primary/30 text-foreground/90 font-sans shadow-lg leading-relaxed relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
                                <p className="mb-4 text-justify">{generatedReading}</p>

                                {/* Subtle Premium Ad Injection */}
                                <div className="mt-6 pt-4 border-t border-border/50 text-[13px] italic text-foreground/50 bg-background/30 -mx-5 -mb-5 p-5">
                                    <p className="flex items-start gap-2">
                                        <AlertCircle className="w-4 h-4 text-secondary/80 shrink-0 mt-0.5" />
                                        <span>
                                            Want a deeper dive? <a href="#" className="text-secondary/90 hover:underline not-italic font-medium transition-colors">Subscribe to Premium</a> to unlock personalized Tarot readings, full Natal Charts, and uninterrupted guidance.
                                        </span>
                                    </p>
                                </div>
                            </div>

                            <div className="flex justify-end mt-2">
                                <button
                                    onClick={resetAgent}
                                    className="text-xs bg-surface border border-border hover:border-primary/50 text-foreground/70 px-4 py-2 rounded-full transition-all flex items-center gap-2 group"
                                >
                                    <Sparkles className="w-3 h-3 group-hover:text-primary transition-colors" /> Consult Another Scope
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Input Area (Visual Only) */}
            <div className="p-4 border-t border-border bg-surface/50">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Select a reading scope above..."
                        disabled
                        className="w-full bg-background border border-border rounded-xl py-3 pl-4 pr-12 text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 cursor-not-allowed opacity-50"
                    />
                    <button disabled className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-foreground/30 rounded-lg">
                        <Send className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}
