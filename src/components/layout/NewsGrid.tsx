import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Newspaper } from "lucide-react";

// Placeholder data for the news section
const MOCK_NEWS = [
    {
        id: 1,
        title: "The Great 'Cosmic-lignment': What It Means For Your Zodiac",
        excerpt: "Jupiter enters Leo this week, bringing unmatched energy to all feline-spirited individuals...",
        category: "Astrology",
        image: "/images/zodiac_leo.png",
        date: "Oct 24, 2026"
    },
    {
        id: 2,
        title: "Top 5 Celestial Entities of the Lunar Cycle",
        excerpt: "From midnight zoomies to stolen treats, these cosmic cats couldn't stay out of the spotlight...",
        category: "Entertainment",
        image: "/images/zodiac_scorpio.png",
        date: "Oct 23, 2026"
    },
    {
        id: 3,
        title: "Are Magnetic Storms Affecting Your Cat's Mood?",
        excerpt: "Scientists link recent solar flare activity to an increase in unprompted meowing at 3 AM...",
        category: "Science",
        image: "/images/zodiac_aquarius.png",
        date: "Oct 22, 2026"
    }
];

export default function NewsGrid() {
    return (
        <section className="py-20 bg-background relative">
            <div className="container mx-auto px-4 relative z-10">
                <div className="flex items-center justify-between mb-12">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-surface rounded-xl border border-border">
                            <Newspaper className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                            <h2 className="text-3xl font-heading font-bold text-foreground">Cosmic Chronicles</h2>
                            <p className="text-foreground/60 text-sm mt-1">Latest news from the mystical realm</p>
                        </div>
                    </div>

                    <Link href="/news" className="hidden md:flex items-center gap-2 text-primary hover:text-secondary transition-colors font-medium">
                        View All <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {MOCK_NEWS.map((article) => (
                        <Link href={`/news/${article.id}`} key={article.id} className="group block h-full">
                            <article className="cat-frame h-full flex flex-col transition-all hover:-translate-y-2 hover:shadow-[0_10px_40px_-15px_rgba(157,114,255,0.3)]">
                                {/* Image Placeholder */}
                                <div className="w-full h-48 bg-surface-hover relative overflow-hidden">
                                    <Image
                                        src={article.image}
                                        alt={article.title}
                                        fill
                                        className="object-cover opacity-75"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent z-10" />
                                    <span className="absolute top-4 left-4 z-20 px-3 py-1 bg-background/80 backdrop-blur-sm border border-border rounded-full text-xs font-medium text-primary">
                                        {article.category}
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="p-6 flex-1 flex flex-col">
                                    <div className="text-xs text-foreground/50 mb-3">{article.date}</div>
                                    <h3 className="font-heading font-semibold text-xl text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                                        {article.title}
                                    </h3>
                                    <p className="text-sm text-foreground/70 mb-6 flex-1 line-clamp-3">
                                        {article.excerpt}
                                    </p>

                                    <div className="mt-auto flex items-center gap-2 text-sm font-medium text-primary opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all">
                                        Read un-abridged <ArrowRight className="w-4 h-4" />
                                    </div>
                                </div>
                            </article>
                        </Link>
                    ))}
                </div>

                <div className="mt-10 flex justify-center md:hidden">
                    <Link href="/news" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border bg-surface text-foreground font-medium hover:bg-surface-hover transition-colors">
                        View All News
                    </Link>
                </div>
            </div>
        </section>
    );
}
