export type Question = {
    id: string;
    question: string;
    type: "single" | "multi";
    options: {
        label: string;
        value: string;
        icon?: string;
    }[];
};

export const surveyQuestions: Question[] = [
    {
        id: "environment",
        question: "What kind of places do you enjoy most while traveling?",
        type: "single",
        options: [
            { label: "Nature & Calm", value: "nature", icon: "🌲" },
            { label: "City & Exploration", value: "city", icon: "🏙️" },
            { label: "A mix of both", value: "mix", icon: "🏞️" },
        ],
    },
    {
        id: "food",
        question: "What kind of food do you prefer?",
        type: "single",
        options: [
            { label: "Street Food", value: "street", icon: "🌯" },
            { label: "Fine Dining", value: "luxury", icon: "🥂" },
            { label: "Local & Authentic", value: "local", icon: "🥘" },
        ],
    },
    {
        id: "pace",
        question: "Preferred daily pace?",
        type: "single",
        options: [
            { label: "Slow (Relaxed)", value: "slow", icon: "🐢" },
            { label: "Moderate (Balanced)", value: "moderate", icon: "🚶" },
            { label: "Busy (Packed)", value: "fast", icon: "🏃" },
        ],
    },
    {
        id: "interests",
        question: "Your main interests? (Pick all that apply)",
        type: "multi",
        options: [
            { label: "Museums & History", value: "history", icon: "🏛️" },
            { label: "Art & Culture", value: "art", icon: "🎨" },
            { label: "Entertainment & Nightlife", value: "nightlife", icon: "🎭" },
            { label: "Shopping", value: "shopping", icon: "🛍️" },
        ],
    },
    {
        id: "popculture",
        question: "Interest in movies / TV shows / pop culture?",
        type: "single",
        options: [
            { label: "Very Interested", value: "high", icon: "🎬" },
            { label: "Somewhat", value: "medium", icon: "📺" },
            { label: "Not Interested", value: "low", icon: "🚫" },
        ],
    },
    {
        id: "priority",
        question: "What matters most to you on a trip?",
        type: "single",
        options: [
            { label: "Photography", value: "photo", icon: "📸" },
            { label: "Experiences", value: "experiences", icon: "🎒" },
            { label: "Relaxation", value: "relax", icon: "🧘" },
        ],
    },
    {
        id: "companions",
        question: "Who are you traveling with?",
        type: "single",
        options: [
            { label: "Solo", value: "solo", icon: "🧍" },
            { label: "Partner", value: "partner", icon: "💑" },
            { label: "Friends", value: "friends", icon: "👯" },
            { label: "Family", value: "family", icon: "👨‍👩‍👧‍👦" },
        ],
    },
    {
        id: "budget",
        question: "Budget preference?",
        type: "single",
        options: [
            { label: "Budget-friendly", value: "budget", icon: "💸" },
            { label: "Balanced", value: "balanced", icon: "⚖️" },
            { label: "Comfort-focused", value: "luxury", icon: "💎" },
        ],
    },
];
