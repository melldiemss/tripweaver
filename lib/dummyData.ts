export type Activity = {
    id: string;
    time: string;
    title: string;
    description: string;
    type: "activity" | "food" | "event" | "movie";
    location?: string;
    image?: string;
    tags?: string[];
    meta?: {
        movieTitle?: string;
        eventName?: string;
    };
};

export type DayPlan = {
    day: number;
    date: string;
    activities: Activity[];
};

// Country-specific data databases
const countryData: Record<string, any> = {
    "Georgia": {
        landmarks: ["Narikala Fortress", "Holy Trinity Cathedral", "Bridge of Peace", "Mtatsminda Park", "Chronicles of Georgia", "Botanical Garden"],
        lunch: ["Shavi Lomi", "Pasanauri", "Salobie Bia", "Racha Tavern", "Mapshalia", "Ezo"],
        dinner: ["Barbarestan", "Funicular Restaurant", "Keto and Kote", "Cafe Littera", "Otium", "Azarphesha"],
        cafes: ["Fabrika Hostel & Cafe", "Stamba Cafe", "Linville", "Coffee LAB", "Puri Guliani", "Entree"],
        culture: ["National Museum of Georgia", "Dry Bridge Market", "Abanotubani Sulfur Baths", "Gabriadze Theater", "MoMA Tbilisi"],
        nightlife: ["Bassiani", "Khidi", "Politika", "Dedaena Bar", "Fabrika Courtyard", "Sakhelosno Bar"]
    },
    "Japan": {
        landmarks: ["Senso-ji Temple", "Tokyo Tower", "Shibuya Crossing", "Meiji Shrine", "Imperial Palace", "Skytree"],
        lunch: ["Ichiran Ramen", "Tsukiji Outer Market", "Gyukatsu Motomura", "Afuri Ramen", "Sushi Zanmai"],
        dinner: ["Gonpachi", "Kaikaya by the Sea", "Omoide Yokocho", "Kobe Beef Kaiseki 511", "Robot Restaurant"],
        cafes: ["Omotesando Koffee", "Cafe Kitsune", "Blue Bottle Aoyama", "Streamer Coffee Company"],
        culture: ["TeamLab Planets", "Ghibli Museum", "Akihabara Electric Town", "Nezu Museum"],
        nightlife: ["Golden Gai", "Womb Tokyo", "Bar High Five", "New York Bar", "ATOM Tokyo"]
    },
    "Italy": {
        landmarks: ["Colosseum", "Pantheon", "Trevi Fountain", "Vatican Museums", "St. Peter's Basilica"],
        lunch: ["Da Enzo al 29", "Roscioli", "Pizzarium Bonci", "Enoteca Corsi"],
        dinner: ["Roma Sparita", "Salumeria Roscioli", "Taverna Trilussa", "Armando al Pantheon"],
        cafes: ["Sant'Eustachio Il Caffè", "Antico Caffè Greco", "Tazza D'Oro", "Faro - Luminaries of Coffee"],
        culture: ["Borghese Gallery", "Roman Forum", "Trastevere Stroll", "Capitoline Museums"],
        nightlife: ["Jerry Thomas Speakeasy", "Scholars Lounge", "Ice Club", "Bar del Fico"]
    },
    "Turkey": {
        landmarks: ["Hagia Sophia", "Blue Mosque", "Topkapi Palace", "Galata Tower", "Basilica Cistern", "Grand Bazaar"],
        lunch: ["Hafiz Mustafa 1864", "Tarihi Sultanahmet Koftecisi", "Durumzade", "Ciya Sofrasi", "Zubeyir Ocakbasi"],
        dinner: ["Mikla", "Sunset Grill & Bar", "Ulus 29", "Nusr-Et Steakhouse", "Balikci Sabahattin"],
        cafes: ["Mandabatmaz", "Brew Coffeeworks", "Mado", "Corlulu Ali Pasa Medresesi", "Kurukahveci Mehmet Efendi"],
        culture: ["Istanbul Modern", "Pera Museum", "Galata Whirling Dervish Hall", "Museum of Innocence"],
        nightlife: ["Reina", "Sortie", "360 Istanbul", "Anjelique", "Babylon Bomonti", "Nardis Jazz Club"]
    }
};

const genericData = {
    landmarks: ["Central Plaza", "Old Town Square", "City Cathedral", "Grand Park", "The Royal Palace"],
    lunch: ["The Golden Spoon", "City Bistro", "Market Hall", "Pasta & Wine", "The Local Kitchen"],
    dinner: ["Skyline Lounge", "The Old Tavern", "Riverview Dining", "Midnight Blue", "The Rooftop"],
    cafes: ["Central Perk", "The Daily Grind", "Sweet Cravings Cafe", "Morning Brew", "The Beanery"],
    culture: ["National Art Gallery", "Historic District", "Cultural Center", "Science Museum"],
    nightlife: ["Club Neon", "The Jazz Cellar", "Rooftop Bar", "Midnight Lounge"]
};

const usedLocations = new Set<string>();

export function getRandomLocation(country: string, category: "landmarks" | "lunch" | "dinner" | "cafes" | "culture" | "nightlife", exclude: string[] = []): string {
    const data = countryData[country] || genericData;
    const options = data[category] || [];

    // Filter out excluded items AND globally used items to ensure freshness even on shuffle
    const available = options.filter((opt: string) => !exclude.includes(opt) && !usedLocations.has(opt));

    // If we run out of globally unique items, just avoid the excluded ones
    if (available.length === 0) {
        const fallbackAvailable = options.filter((opt: string) => !exclude.includes(opt));
        return fallbackAvailable[Math.floor(Math.random() * fallbackAvailable.length)] || options[0];
    }

    const selected = available[Math.floor(Math.random() * available.length)];
    usedLocations.add(selected);
    return selected;
}

export function generateItinerary(country: string, interests: string[] = []): DayPlan[] {
    const data = countryData[country] || genericData;
    usedLocations.clear();
    const hasNightlife = interests.includes("nightlife");

    const getUnique = (category: string) => {
        const options = data[category] || [];
        const available = options.filter((opt: string) => !usedLocations.has(opt));

        let selected;
        if (available.length > 0) {
            selected = available[Math.floor(Math.random() * available.length)];
        } else {
            selected = options[Math.floor(Math.random() * options.length)];
        }
        usedLocations.add(selected);
        return selected;
    };

    const days = 3;
    const itinerary: DayPlan[] = [];

    for (let i = 1; i <= days; i++) {
        // Pre-select locations
        const morningLoc = getUnique("landmarks");
        const lunchLoc = getUnique("lunch");
        const afteroonLoc = getUnique("culture");
        const coffeeLoc = getUnique("cafes");
        const dinnerLoc = getUnique("dinner");

        const activities: Activity[] = [
            {
                id: `d${i}-1`,
                time: "09:00 AM",
                title: morningLoc, // Specific Name
                description: `Start your day visiting this iconic landmark.`, // Generic desc
                type: "activity",
                location: morningLoc,
                tags: ["Sightseeing", "Walk"],
            },
            {
                id: `d${i}-2`,
                time: "12:30 PM",
                title: `Lunch at ${lunchLoc}`, // Specific Name
                description: "Enjoy top-rated local dishes at this popular spot.",
                type: "food",
                location: lunchLoc,
                tags: ["Food", "Lunch"],
            },
            {
                id: `d${i}-3`,
                time: "03:00 PM",
                title: afteroonLoc, // Specific Name
                description: "Immerse yourself in culture and history here.",
                type: "activity",
                location: afteroonLoc,
                tags: ["Hidden Gem", "Culture"],
            },
            {
                id: `d${i}-coffee`,
                time: "04:30 PM",
                title: coffeeLoc, // Specific Name
                description: "Relax with artisan coffee and pastries.",
                type: "food",
                location: coffeeLoc,
                tags: ["Coffee", "Dessert", "Relax"],
            },
            {
                id: `d${i}-4`,
                time: "07:00 PM",
                title: `Dinner at ${dinnerLoc}`, // Specific Name
                description: "Experience the best of the city's nightlife and dining.",
                type: "activity",
                location: dinnerLoc,
                tags: ["Dinner", "Nightlife"],
            }
        ];

        if (hasNightlife) {
            const nightLoc = getUnique("nightlife");
            activities.push({
                id: `d${i}-night`,
                time: "10:00 PM",
                title: `Night out at ${nightLoc}`,
                description: "Experience the vibrant local nightlife scene.",
                type: "event",
                location: nightLoc,
                tags: ["Nightlife", "Bar", "Club"]
            });
        }

        itinerary.push({
            day: i,
            date: `Day ${i}`,
            activities: activities
        });
    }

    // Inject special items
    itinerary[0].activities.push({
        id: "movie-1",
        time: "05:00 PM",
        title: "Movie Location Visit",
        description: "Visit the filming location of a famous scene.",
        type: "movie",
        location: country === "Georgia" ? "Fabrika" : country === "Turkey" ? "Grand Bazaar" : "Local Cinema",
        meta: { movieTitle: country === "Georgia" ? "Fast & Furious 9" : country === "Turkey" ? "Skyfall" : "Local Film" },
        tags: ["Movie Location"]
    });

    return itinerary;
}
