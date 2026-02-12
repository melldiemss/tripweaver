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

export type Venue = {
    name: string;
    dish?: string;
    allergy?: string;
    desc?: string; // For landmarks/culture
};

// Country-specific data databases
const countryData: Record<string, Record<string, Venue[]>> = {
    "Georgia": {
        landmarks: [
            { name: "Narikala Fortress", desc: "Ancient fortress overlooking Tbilisi." },
            { name: "Holy Trinity Cathedral", desc: "The main cathedral of the Georgian Orthodox Church." },
            { name: "Bridge of Peace", desc: "Modern glass bridge connecting Old and New Tbilisi." },
            { name: "Mtatsminda Park", desc: "Hilltop park with panoramic views." },
            { name: "Chronicles of Georgia", desc: "Monumental sculpture depicting Georgian history." },
            { name: "Botanical Garden", desc: "Lush gardens behind Narikala Fortress." }
        ],
        lunch: [
            { name: "Shavi Lomi", dish: "Gobi (Appetizer Platter)", allergy: "Walnuts" },
            { name: "Pasanauri", dish: "Khinkali (Dumplings)", allergy: "Gluten" },
            { name: "Salobie Bia", dish: "Lobio (Bean Stew)", allergy: "Cilantro" },
            { name: "Racha Tavern", dish: "Khachapuri", allergy: "Dairy" },
            { name: "Mapshalia", dish: "Elarji (Cornmeal & Cheese)", allergy: "Dairy" },
            { name: "Ezo", dish: "Organic Roast Chicken", allergy: "Garlic" }
        ],
        dinner: [
            { name: "Barbarestan", dish: "Duck with Quince", allergy: "Nuts" },
            { name: "Funicular Restaurant", dish: "Adjarian Khachapuri", allergy: "Dairy, Gluten" },
            { name: "Keto and Kote", dish: "Veal Stew", allergy: "Cilantro" },
            { name: "Cafe Littera", dish: "Trout with Pomegranate", allergy: "Fish" },
            { name: "Otium", dish: "Beef Cheeks", allergy: "Red Wine" },
            { name: "Azarphesha", dish: "Wild Mushroom Stew", allergy: "Mushrooms" }
        ],
        cafes: [
            { name: "Fabrika Hostel & Cafe", dish: "Carrot Cake", allergy: "Gluten, Nuts" },
            { name: "Stamba Cafe", dish: "Homemade Chocolates", allergy: "Dairy" },
            { name: "Linville", dish: "Honey Cake", allergy: "Honey, Gluten" },
            { name: "Coffee LAB", dish: "Cold Brew", allergy: "Caffeine" },
            { name: "Puri Guliani", dish: "Doughnuts (Ponchiki)", allergy: "Gluten" },
            { name: "Entree", dish: "Croissants", allergy: "Gluten, Butter" }
        ],
        culture: [
            { name: "National Museum of Georgia", desc: "Home to the Archaeological Treasury." },
            { name: "Dry Bridge Market", desc: "Famous flea market for antiques." },
            { name: "Abanotubani Sulfur Baths", desc: "Historic bath district." },
            { name: "Gabriadze Theater", desc: "Marionette theater with a clock tower." },
            { name: "MoMA Tbilisi", desc: "Modern Art Museum." }
        ],
        nightlife: [
            { name: "Bassiani", dish: "Techno Music", allergy: "Flashing Lights" }, // Creative interpretation for nightlife
            { name: "Khidi", dish: "Industrial Techno", allergy: "Loud Noise" },
            { name: "Politika", dish: "Craft Cocktails", allergy: "Alcohol" },
            { name: "Dedaena Bar", dish: "Local Draft Beer", allergy: "Gluten" },
            { name: "Fabrika Courtyard", dish: "Social Vibes", allergy: "None" },
            { name: "Sakhelosno Bar", dish: "Chacha Shots", allergy: "Alcohol" }
        ]
    },
    "Japan": {
        landmarks: [
            { name: "Senso-ji Temple", desc: "Tokyo's oldest temple." },
            { name: "Tokyo Tower", desc: "Communications and observation tower." },
            { name: "Shibuya Crossing", desc: "Famous scramble crossing." },
            { name: "Meiji Shrine", desc: "Shinto shrine dedicated to Emperor Meiji." },
            { name: "Imperial Palace", desc: "Primary residence of the Emperor." },
            { name: "Skytree", desc: "Tallest tower in the world." }
        ],
        lunch: [
            { name: "Ichiran Ramen", dish: "Tonkotsu Ramen", allergy: "Pork, Gluten" },
            { name: "Tsukiji Outer Market", dish: "Fresh Sashimi Bowl", allergy: "Raw Fish" },
            { name: "Gyukatsu Motomura", dish: "Beef Cutlet", allergy: "Gluten" },
            { name: "Afuri Ramen", dish: "Yuzu Shio Ramen", allergy: "Gluten, Citrus" },
            { name: "Sushi Zanmai", dish: "Tuna Nigiri", allergy: "Raw Fish" }
        ],
        dinner: [
            { name: "Gonpachi", dish: "Soba Noodles", allergy: "Buckwheat" },
            { name: "Kaikaya by the Sea", dish: "Tuna Spare Ribs", allergy: "Fish" },
            { name: "Omoide Yokocho", dish: "Yakitori", allergy: "Soy Sauce" },
            { name: "Kobe Beef Kaiseki 511", dish: "A5 Kobe Beef", allergy: "Beef Fat" },
            { name: "Robot Restaurant", dish: "Bento Box", allergy: "Sensory Overload" }
        ],
        cafes: [
            { name: "Omotesando Koffee", dish: "Kashi", allergy: "Gluten" },
            { name: "Cafe Kitsune", dish: "Fox Cookie", allergy: "Gluten" },
            { name: "Blue Bottle Aoyama", dish: "Liege Waffle", allergy: "Gluten" },
            { name: "Streamer Coffee Company", dish: "Military Latte", allergy: "Dairy, Caffeine" }
        ],
        culture: [
            { name: "TeamLab Planets", desc: "Digital art museum." },
            { name: "Ghibli Museum", desc: "Animation museum." },
            { name: "Akihabara Electric Town", desc: "Hub for anime and electronics." },
            { name: "Nezu Museum", desc: "Asian art museum with garden." }
        ],
        nightlife: [
            { name: "Golden Gai", dish: "Unique Bar Hopping", allergy: "Smoke" },
            { name: "Womb Tokyo", dish: "House Music", allergy: "Loud Noise" },
            { name: "Bar High Five", dish: "Custom Cocktails", allergy: "Alcohol" },
            { name: "New York Bar", dish: "Jazz & Views", allergy: "Heights" },
            { name: "ATOM Tokyo", dish: "Club Hits", allergy: "Crowds" }
        ]
    },
    "Italy": {
        landmarks: [
            { name: "Colosseum", desc: "Iconic symbol of Imperial Rome." },
            { name: "Pantheon", desc: "Former Roman temple." },
            { name: "Trevi Fountain", desc: "Baroque fountain." },
            { name: "Vatican Museums", desc: "Art museums of Vatican City." },
            { name: "St. Peter's Basilica", desc: "Renaissance church." }
        ],
        lunch: [
            { name: "Da Enzo al 29", dish: "Carciofi alla Giudia", allergy: "Fried Oil" },
            { name: "Roscioli", dish: "Carbonara", allergy: "Egg, Pork, Gluten" },
            { name: "Pizzarium Bonci", dish: "Pizza al Taglio", allergy: "Gluten" },
            { name: "Enoteca Corsi", dish: "Daily Pasta Special", allergy: "Gluten" }
        ],
        dinner: [
            { name: "Roma Sparita", dish: "Cacio e Pepe", allergy: "Dairy, Gluten" },
            { name: "Salumeria Roscioli", dish: "Burrata with Anchovies", allergy: "Dairy, Fish" },
            { name: "Taverna Trilussa", dish: "Ravioli Mimosa", allergy: "Dairy, Gluten" },
            { name: "Armando al Pantheon", dish: "Amatriciana", allergy: "Pork, Gluten" }
        ],
        cafes: [
            { name: "Sant'Eustachio Il Caffè", dish: "Grand Caffè", allergy: "Caffeine" },
            { name: "Antico Caffè Greco", dish: "Tiramisu", allergy: "Dairy, Espresso" },
            { name: "Tazza D'Oro", dish: "Granita di Caffè", allergy: "Dairy, Caffeine" },
            { name: "Faro - Luminaries of Coffee", dish: "Specialty Pour Over", allergy: "Caffeine" }
        ],
        culture: [
            { name: "Borghese Gallery", desc: "Art gallery in Villa Borghese." },
            { name: "Roman Forum", desc: "Rectangular forum surrounded by ruins." },
            { name: "Trastevere Stroll", desc: "Bohemian neighborhood." },
            { name: "Capitoline Museums", desc: "Archaeological museums." }
        ],
        nightlife: [
            { name: "Jerry Thomas Speakeasy", dish: "Prohibition Cocktails", allergy: "Alcohol" },
            { name: "Scholars Lounge", dish: "Guinness", allergy: "Gluten" },
            { name: "Ice Club", dish: "Vodka Shots", allergy: "Cold" },
            { name: "Bar del Fico", dish: "Aperol Spritz", allergy: "Alcohol" }
        ]
    },
    "Turkey": {
        landmarks: [
            { name: "Hagia Sophia", desc: "Grand mosque and former church." },
            { name: "Blue Mosque", desc: "Historic mosque known for blue tiles." },
            { name: "Topkapi Palace", desc: "Ottoman imperial palace." },
            { name: "Galata Tower", desc: "Medieval stone tower." },
            { name: "Basilica Cistern", desc: "Ancient underground cistern." },
            { name: "Grand Bazaar", desc: "One of the largest covered markets." }
        ],
        lunch: [
            { name: "Hafiz Mustafa 1864", dish: "Baklava & Turkish Delight", allergy: "Nuts, Gluten, Sugar" },
            { name: "Tarihi Sultanahmet Koftecisi", dish: "Grilled Meatballs (Kofte)", allergy: "Meat" },
            { name: "Durumzade", dish: "Adana Durum", allergy: "Gluten, Meat" },
            { name: "Ciya Sofrasi", dish: "Regional Anatolian Dishes", allergy: "Various" },
            { name: "Zubeyir Ocakbasi", dish: "Lamb Shish", allergy: "Meat" }
        ],
        dinner: [
            { name: "Mikla", dish: "Octopus with Pickled Vegetables", allergy: "Seafood" },
            { name: "Sunset Grill & Bar", dish: "Sushi Platter", allergy: "Fish, Soy" },
            { name: "Ulus 29", dish: "Duck Confit", allergy: "Meat" },
            { name: "Nusr-Et Steakhouse", dish: "Gold Steak", allergy: "Expensive taste" },
            { name: "Balikci Sabahattin", dish: "Grilled Sea Bass", allergy: "Fish" }
        ],
        cafes: [
            { name: "Mandabatmaz", dish: "Thick Turkish Coffee", allergy: "Caffeine" },
            { name: "Brew Coffeeworks", dish: "V60 Brew", allergy: "Caffeine" },
            { name: "Mado", dish: "Maraş Ice Cream", allergy: "Dairy, Pistachio" },
            { name: "Corlulu Ali Pasa Medresesi", dish: "Hookah & Tea", allergy: "Smoke" },
            { name: "Kurukahveci Mehmet Efendi", dish: "Fresh Ground Coffee", allergy: "Caffeine" }
        ],
        culture: [
            { name: "Istanbul Modern", desc: "Contemporary art museum." },
            { name: "Pera Museum", desc: "Art museum in Beyoğlu." },
            { name: "Galata Whirling Dervish Hall", desc: "Sufi dance performance." },
            { name: "Museum of Innocence", desc: "Museum based on Orhan Pamuk's novel." }
        ],
        nightlife: [
            { name: "Reina", dish: "Bosphorus Views", allergy: "Crowds" }, // Note: Reina is closed/historic, better replace with Sortie? Keeping for now or swapping content.
            { name: "Sortie", dish: "Vodka Cocktails", allergy: "Alcohol" },
            { name: "360 Istanbul", dish: "Rooftop Party", allergy: "Heights" },
            { name: "Anjelique", dish: "House Music", allergy: "Loud Noise" },
            { name: "Babylon Bomonti", dish: "Live Concerts", allergy: "None" },
            { name: "Nardis Jazz Club", dish: "Live Jazz", allergy: "None" }
        ]
    }
};

const genericData: Record<string, Venue[]> = {
    landmarks: [{ name: "Central Plaza" }, { name: "Old Town Square" }, { name: "City Cathedral" }, { name: "Grand Park" }, { name: "The Royal Palace" }],
    lunch: [{ name: "The Golden Spoon", dish: "Chef's Special", allergy: "None" }, { name: "City Bistro", dish: "Burger", allergy: "Gluten" }, { name: "Market Hall", dish: "Fresh Soup", allergy: "None" }, { name: "Pasta & Wine", dish: "Carbonara", allergy: "Dairy" }, { name: "The Local Kitchen", dish: "Stew", allergy: "Meat" }],
    dinner: [{ name: "Skyline Lounge", dish: "Steak", allergy: "Meat" }, { name: "The Old Tavern", dish: "Fish & Chips", allergy: "Fish" }, { name: "Riverview Dining", dish: "Salmon", allergy: "Fish" }, { name: "Midnight Blue", dish: "Pasta", allergy: "Gluten" }, { name: "The Rooftop", dish: "Cocktails", allergy: "Alcohol" }],
    cafes: [{ name: "Central Perk", dish: "Cheesecake", allergy: "Dairy" }, { name: "The Daily Grind", dish: "Latte", allergy: "Dairy" }, { name: "Sweet Cravings Cafe", dish: "Brownie", allergy: "Nuts" }, { name: "Morning Brew", dish: "Bagel", allergy: "Gluten" }, { name: "The Beanery", dish: "Espresso", allergy: "Caffeine" }],
    culture: [{ name: "National Art Gallery" }, { name: "Historic District" }, { name: "Cultural Center" }, { name: "Science Museum" }],
    nightlife: [{ name: "Club Neon", dish: "Neon Shots", allergy: "Alcohol" }, { name: "The Jazz Cellar", dish: "Wiskey", allergy: "Alcohol" }, { name: "Rooftop Bar", dish: "Beer", allergy: "Gluten" }, { name: "Midnight Lounge", dish: "Martini", allergy: "Alcohol" }]
};

const usedLocations = new Set<string>();

export function getRandomLocation(country: string, category: "landmarks" | "lunch" | "dinner" | "cafes" | "culture" | "nightlife", exclude: string[] = []): Venue {
    const data = countryData[country] || genericData;
    const options = data[category] || [];

    // Filter out excluded items (by name) AND globally used items to ensure freshness even on shuffle
    const available = options.filter((opt) => !exclude.includes(opt.name) && !usedLocations.has(opt.name));

    // If we run out of globally unique items, just avoid the excluded ones
    if (available.length === 0) {
        const fallbackAvailable = options.filter((opt) => !exclude.includes(opt.name));
        return fallbackAvailable[Math.floor(Math.random() * fallbackAvailable.length)] || options[0];
    }

    const selected = available[Math.floor(Math.random() * available.length)];
    usedLocations.add(selected.name);
    return selected;
}

export function generateItinerary(country: string, interests: string[] = []): DayPlan[] {
    const data = countryData[country] || genericData;
    usedLocations.clear();
    const hasNightlife = interests.includes("nightlife");

    const getUnique = (category: string): Venue => {
        const options = data[category] || [];
        const available = options.filter((opt) => !usedLocations.has(opt.name));

        let selected;
        if (available.length > 0) {
            selected = available[Math.floor(Math.random() * available.length)];
        } else {
            selected = options[Math.floor(Math.random() * options.length)];
        }
        usedLocations.add(selected.name);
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
                title: morningLoc.name,
                description: morningLoc.desc || `Start your day visiting this iconic landmark.`,
                type: "activity",
                location: morningLoc.name,
                tags: ["Sightseeing", "Walk"],
            },
            {
                id: `d${i}-2`,
                time: "12:30 PM",
                title: `Lunch at ${lunchLoc.name}`,
                description: `Enjoy top-rated local dishes. Must Try: ${lunchLoc.dish}. ⚠️ Allergy: ${lunchLoc.allergy}.`,
                type: "food",
                location: lunchLoc.name,
                tags: ["Food", "Lunch"],
            },
            {
                id: `d${i}-3`,
                time: "03:00 PM",
                title: afteroonLoc.name,
                description: afteroonLoc.desc || "Immerse yourself in culture and history here.",
                type: "activity",
                location: afteroonLoc.name,
                tags: ["Hidden Gem", "Culture"],
            },
            {
                id: `d${i}-coffee`,
                time: "04:30 PM",
                title: coffeeLoc.name,
                description: `Relax with artisan coffee. Famous for: ${coffeeLoc.dish}.`,
                type: "food",
                location: coffeeLoc.name,
                tags: ["Coffee", "Dessert", "Relax"],
            },
            {
                id: `d${i}-4`,
                time: "07:00 PM",
                title: `Dinner at ${dinnerLoc.name}`,
                description: `Experience fine dining. Chef recommends: ${dinnerLoc.dish}. ⚠️ Allergy: ${dinnerLoc.allergy}.`,
                type: "activity",
                location: dinnerLoc.name,
                tags: ["Dinner", "Nightlife"],
            }
        ];

        if (hasNightlife) {
            const nightLoc = getUnique("nightlife");
            activities.push({
                id: `d${i}-night`,
                time: "10:00 PM",
                title: `Night out at ${nightLoc.name}`,
                description: `Experience the vibrant nightlife. Vibe/Drink: ${nightLoc.dish}. ⚠️ Note: ${nightLoc.allergy}.`,
                type: "event",
                location: nightLoc.name,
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
