"use client";

import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/lib/AuthContext";
import { db } from "@/lib/firebase";
import { collection, query, orderBy, limit, onSnapshot, addDoc, serverTimestamp } from "firebase/firestore";
import { Send, Sparkles, MessageCircle, Star } from "lucide-react";

interface ChatMessage {
    id: string;
    text: string;
    uid: string;
    displayName: string;
    createdAt: any;
    isModerator?: boolean;
}

export default function GlobalChat() {
    const { user } = useAuth();
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [newMessage, setNewMessage] = useState("");
    const [activeTab, setActiveTab] = useState<'CHAT' | 'COMMENTS'>('CHAT');
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom
    const scrollToBottom = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
        }
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Subscribe to Firestore collection
    useEffect(() => {
        const q = query(
            collection(db, "global_chat"),
            orderBy("createdAt", "asc"),
            limit(50)
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const fetchedMessages = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as ChatMessage[];

            setMessages(fetchedMessages);
        });

        return () => unsubscribe();
    }, []);

    // Mock AI Moderator Logic (Client-side for demonstration)
    // In a real app, this would be a Firebase Cloud Function triggered on document creation.
    const triggerAIModerator = (text: string) => {
        const lowerText = text.toLowerCase();
        let botReply = "";

        if (lowerText.includes("hello") || lowerText.includes("hi")) {
            botReply = "Greetings, seeker. The stars welcome your presence in the Esoterea community.";
        } else if (lowerText.includes("mercury") || lowerText.includes("retrograde")) {
            botReply = "Ah, Mercury's dance... Remember to ground your energy and double-check all technical communications today.";
        } else if (lowerText.includes("moon") || lowerText.includes("sun")) {
            botReply = "The celestial bodies guide us. Have you checked your personalized reading to see how this affects your sign?";
        } else if (lowerText.includes("dog") || lowerText.includes("bark")) {
            botReply = "We sense... incompatible energies. Please align your vibrations with the feline cosmos of Esoterea.";
        }

        if (botReply) {
            setTimeout(async () => {
                try {
                    await addDoc(collection(db, "global_chat"), {
                        text: botReply,
                        uid: "esoterea-moderator-bot",
                        displayName: "Cosmic Moderator",
                        isModerator: true,
                        createdAt: serverTimestamp(),
                    });
                } catch (error) {
                    console.error("Bot failed to reply:", error);
                }
            }, 2000); // 2 second delay for realistic feel
        }
    };

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || !user) return;

        const messageText = newMessage.trim();
        setNewMessage("");

        try {
            await addDoc(collection(db, "global_chat"), {
                text: messageText,
                uid: user.uid,
                displayName: user.displayName || "Cosmic Wanderer",
                createdAt: serverTimestamp(),
            });

            // Trigger the mock moderator check
            triggerAIModerator(messageText);

        } catch (error) {
            console.error("Error sending message:", error);
        }
    };

    return (
        <div className="cat-frame h-[500px] flex flex-col bg-surface-hover/30 border-primary/20">
            {/* Sidebar Header / Tabs */}
            <div className="flex border-b border-border bg-surface/50 backdrop-blur-sm p-2 gap-2">
                <button
                    onClick={() => setActiveTab('CHAT')}
                    className={`flex-1 py-2 text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-all ${activeTab === 'CHAT' ? 'bg-primary text-white shadow-md' : 'text-foreground/60 hover:text-primary hover:bg-surface-hover'
                        }`}
                >
                    <MessageCircle className="w-4 h-4" /> Global Chat
                </button>
                <button
                    onClick={() => setActiveTab('COMMENTS')}
                    className={`flex-1 py-2 text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-all ${activeTab === 'COMMENTS' ? 'bg-secondary text-background shadow-md' : 'text-foreground/60 hover:text-secondary hover:bg-surface-hover'
                        }`}
                >
                    <Star className="w-4 h-4" /> Latest Comments
                </button>
            </div>

            {/* Chat Messages Area */}
            {activeTab === 'CHAT' ? (
                <>
                    <div
                        ref={scrollContainerRef}
                        className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar"
                    >
                        {messages.length === 0 ? (
                            <div className="text-center text-foreground/40 text-sm mt-10">
                                The cosmic silence is deafening. Send a message to start the resonance.
                            </div>
                        ) : (
                            messages.map((msg) => {
                                const isMe = user && msg.uid === user.uid;

                                return (
                                    <div key={msg.id} className={`flex gap-3 ${isMe ? 'flex-row-reverse' : ''}`}>
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold text-xs ${msg.isModerator
                                            ? 'bg-secondary text-background cat-glow'
                                            : isMe
                                                ? 'bg-primary text-white'
                                                : 'bg-surface border border-border text-primary'
                                            }`}>
                                            {msg.isModerator ? <Sparkles className="w-4 h-4" /> : msg.displayName.charAt(0).toUpperCase()}
                                        </div>

                                        <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} max-w-[80%]`}>
                                            <span className="text-[10px] text-foreground/50 mb-1 px-1">
                                                {msg.isModerator ? 'Esoterea Guide' : msg.displayName}
                                            </span>
                                            <div className={`p-3 rounded-2xl text-sm ${msg.isModerator
                                                ? 'bg-secondary/10 border border-secondary/30 text-foreground'
                                                : isMe
                                                    ? 'bg-primary text-white rounded-tr-sm'
                                                    : 'bg-surface border border-border text-foreground/90 rounded-tl-sm'
                                                }`}>
                                                {msg.text}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>

                    {/* Chat Input */}
                    <div className="p-4 border-t border-border bg-surface/50">
                        {user ? (
                            <form onSubmit={handleSendMessage} className="relative">
                                <input
                                    type="text"
                                    placeholder="Broadcast to the cosmos..."
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    className="w-full bg-background border border-border rounded-xl py-3 pl-4 pr-12 text-sm text-foreground focus:outline-none focus:border-primary/50"
                                />
                                <button
                                    type="submit"
                                    disabled={!newMessage.trim()}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-primary hover:text-white hover:bg-primary rounded-lg transition-colors disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-primary"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </form>
                        ) : (
                            <div className="text-center bg-background border border-border rounded-xl py-3 px-4 text-sm text-foreground/50 flex flex-col items-center gap-2">
                                <span>Sign in to join the cosmic chat</span>
                            </div>
                        )}
                    </div>
                </>
            ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-8 text-foreground/50">
                    <Star className="w-12 h-12 mb-4 opacity-20" />
                    <p className="font-medium text-foreground/80">Article Comments</p>
                    <p className="text-sm mt-2">Latest community insights on cosmic events will appear here.</p>
                </div>
            )}
        </div>
    );
}
