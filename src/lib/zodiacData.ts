export interface ZodiacSign {
    id: string;
    name: string;
    dates: string;
    shortDescription: string;
    symbol: string;
    element: "Fire" | "Earth" | "Air" | "Water";
    imagePath?: string;
}

export const ZODIAC_SIGNS: ZodiacSign[] = [
    {
        id: "aries",
        name: "Aries",
        dates: "Mar 21 - Apr 19",
        shortDescription: "Bold, energetic, and fiercely independent. The cosmic pioneer.",
        symbol: "♈",
        element: "Fire",
        imagePath: "/images/zodiac_aries.png"
    },
    {
        id: "taurus",
        name: "Taurus",
        dates: "Apr 20 - May 20",
        shortDescription: "Grounded, luxurious, and steadfast. The cosmic anchor.",
        symbol: "♉",
        element: "Earth",
        imagePath: "/images/zodiac_taurus.png"
    },
    {
        id: "gemini",
        name: "Gemini",
        dates: "May 21 - Jun 20",
        shortDescription: "Curious, adaptable, and communicative. The cosmic messenger.",
        symbol: "♊",
        element: "Air",
        imagePath: "/images/zodiac_gemini.png"
    },
    {
        id: "cancer",
        name: "Cancer",
        dates: "Jun 21 - Jul 22",
        shortDescription: "Intuitive, nurturing, and deeply emotional. The cosmic guardian.",
        symbol: "♋",
        element: "Water",
        imagePath: "/images/zodiac_cancer.png"
    },
    {
        id: "leo",
        name: "Leo",
        dates: "Jul 23 - Aug 22",
        shortDescription: "Charismatic, loyal, and fiercely expressive. The cosmic star.",
        symbol: "♌",
        element: "Fire",
        imagePath: "/images/zodiac_leo.png"
    },
    {
        id: "virgo",
        name: "Virgo",
        dates: "Aug 23 - Sep 22",
        shortDescription: "Analytical, helpful, and detail-oriented. The cosmic healer.",
        symbol: "♍",
        element: "Earth",
        imagePath: "/images/zodiac_virgo.png"
    },
    {
        id: "libra",
        name: "Libra",
        dates: "Sep 23 - Oct 22",
        shortDescription: "Diplomatic, aesthetic, and harmony-seeking. The cosmic balancer.",
        symbol: "♎",
        element: "Air",
        imagePath: "/images/zodiac_libra.png"
    },
    {
        id: "scorpio",
        name: "Scorpio",
        dates: "Oct 23 - Nov 21",
        shortDescription: "Intense, transformative, and fiercely loyal. The cosmic mystic.",
        symbol: "♏",
        element: "Water",
        imagePath: "/images/zodiac_scorpio.png"
    },
    {
        id: "sagittarius",
        name: "Sagittarius",
        dates: "Nov 22 - Dec 21",
        shortDescription: "Adventurous, philosophical, and optimistic. The cosmic explorer.",
        symbol: "♐",
        element: "Fire",
        imagePath: "/images/zodiac_sagittarius.png"
    },
    {
        id: "capricorn",
        name: "Capricorn",
        dates: "Dec 22 - Jan 19",
        shortDescription: "Ambitious, disciplined, and responsible. The cosmic architect.",
        symbol: "♑",
        element: "Earth",
        imagePath: "/images/zodiac_capricorn.png"
    },
    {
        id: "aquarius",
        name: "Aquarius",
        dates: "Jan 20 - Feb 18",
        shortDescription: "Innovative, eccentric, and humanitarian. The cosmic visionary.",
        symbol: "♒",
        element: "Air",
        imagePath: "/images/zodiac_aquarius.png"
    },
    {
        id: "pisces",
        name: "Pisces",
        dates: "Feb 19 - Mar 20",
        shortDescription: "Empathetic, artistic, and deeply intuitive. The cosmic dreamer.",
        symbol: "♓",
        element: "Water",
        imagePath: "/images/zodiac_pisces.png"
    },
];
