import { fetchPlaces } from "@/app/actions/places";
import { getRandomLocation } from "./dummyData"; // Fallback for types if needed, or we redefine

export type Activity = {
    id: string;
    time: string;
    title: string;
    description: string;
    type: "activity" | "food" | "event" | "movie";
    location?: string;
    image?: string;
    tags?: string[];
    link?: string;
    rating?: number;
};

export type DayPlan = {
    day: number;
    date: string;
    activities: Activity[];
};

// Helper to infer details based on cuisine
function inferCuisineDetails(cuisine: string | null | undefined) {
    if (!cuisine) return { dish: "Local specialty", allergy: "Ask staff about allergens", desc: "A popular local spot." };

    const c = cuisine.toLowerCase();
    if (c.includes("italian") || c.includes("pizza"))
        return { dish: "Wood-fired Pizza, Truffle Pasta, or Risotto", allergy: "⚠️ Gluten, Dairy", desc: "Authentic Italian flavors." };
    if (c.includes("japan") || c.includes("sushi"))
        return { dish: "Omakase Sushi, Ramen, or Tempura", allergy: "⚠️ Seafood, Soy, Gluten", desc: "Traditional Japanese cuisine." };
    if (c.includes("chinese") || c.includes("asian"))
        return { dish: "Dim Sum, Peking Duck, or Mapo Tofu", allergy: "⚠️ Soy, Peanuts, Gluten", desc: "Aromatic Asian dishes." };
    if (c.includes("mexican") || c.includes("tacos"))
        return { dish: "Street Tacos, Mole, or Enchiladas", allergy: "⚠️ Corn, Dairy", desc: "Zesty Mexican street food." };
    if (c.includes("burger") || c.includes("american"))
        return { dish: "Gourmet Wagyu Burger or BBQ Ribs", allergy: "⚠️ Gluten, Dairy", desc: "Classic American comfort food." };
    if (c.includes("indian"))
        return { dish: "Butter Chicken, Biryani, with Garlic Naan", allergy: "⚠️ Dairy, Nuts", desc: "Spicy and rich Indian flavors." };
    if (c.includes("french"))
        return { dish: "Steak Frites, Duck Confit, or Escargot", allergy: "⚠️ Dairy, Gluten", desc: "Elegant French dining." };
    if (c.includes("thai"))
        return { dish: "Pad Thai, Green Curry, or Tom Yum Soup", allergy: "⚠️ Peanuts, Shellfish", desc: "Sweet and spicy Thai classics." };
    if (c.includes("turkish") || c.includes("kebab"))
        return { dish: "Mixed Grill Platter, Meze, or Baklava", allergy: "⚠️ Dairy, Gluten", desc: "Rich Turkish delights." };
    if (c.includes("seafood"))
        return { dish: "Fresh Catch of the Day or Grilled Octopus", allergy: "⚠️ Shellfish", desc: "Fresh ocean flavors." };
    if (c.includes("steak"))
        return { dish: "Dry-aged Ribeye or Filet Mignon", allergy: "⚠️ Meat", desc: "Premium steakhouse experience." };

    return { dish: `${cuisine.charAt(0).toUpperCase() + cuisine.slice(1)} specialties`, allergy: "Check menu for allergens", desc: `Explore ${cuisine} cuisine.` };
}

export async function generateLiveItinerary(
    location: string,
    interests: string[] = [],
    stayCoords?: { lat: string; lon: string },
    startDate?: Date,
    endDate?: Date
): Promise<DayPlan[]> {
    console.log(`Generating live itinerary for: ${location}, Stay: ${stayCoords ? 'Provided' : 'None'}`);

    // If stayCoords provided, search strictly around there (2km radius)
    // Otherwise fall back to city-wide search
    const query = stayCoords ? { lat: parseFloat(stayCoords.lat), lon: parseFloat(stayCoords.lon) } : location;
    const radius = stayCoords ? 2000 : 5000;

    // Fetch data in parallel for efficiency
    const [landmarks, restaurants, cafes, nightlife, culture] = await Promise.all([
        fetchPlaces(query, "tourist_attraction", radius),
        fetchPlaces(query, "restaurant", radius),
        fetchPlaces(query, "cafe", radius),
        fetchPlaces(query, "bar", radius),
        fetchPlaces(query, "museum", radius)
    ]);

    // Helper to get a random item safely
    const usedIds = new Set<string>();
    const getRandom = (list: any[], fallbackName: string) => {
        const available = list.filter(p => !usedIds.has(p.googleMapsUri));
        if (available.length === 0) {
            // Fallback
            return {
                displayName: { text: fallbackName },
                formattedAddress: "Explore this area",
                rating: 4.5,
                googleMapsUri: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fallbackName)}`,
                cuisine: null
            };
        }
        const item = available[Math.floor(Math.random() * available.length)];
        usedIds.add(item.googleMapsUri);
        return item;
    };

    // Calculate number of days between start and end dates
    const days = startDate && endDate
        ? Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1
        : 3; // Fallback to 3 days if dates not provided

    console.log(`Generating ${days} days of itinerary from ${startDate?.toDateString()} to ${endDate?.toDateString()}`);
    const itinerary: DayPlan[] = [];

    for (let i = 1; i <= days; i++) {
        const morningLoc = getRandom(landmarks, "Morning Stroll");
        const lunchLoc = getRandom(restaurants, "Local Lunch Spot");
        const afternoonLoc = getRandom(culture, "Cultural Visit");
        const coffeeLoc = getRandom(cafes, "Coffee Break");
        const dinnerLoc = getRandom(restaurants, "Dinner Restaurant");

        const lunchInfo = inferCuisineDetails(lunchLoc.cuisine);
        const dinnerInfo = inferCuisineDetails(dinnerLoc.cuisine);

        let activities: Activity[] = [
            {
                id: `d${i}-1`,
                time: "09:00 AM",
                title: morningLoc.displayName.text,
                description: `Walking distance sight. ${stayCoords ? '(Close to Stay)' : ''}`,
                type: "activity",
                location: morningLoc.formattedAddress,
                link: morningLoc.googleMapsUri,
                rating: undefined,
                tags: ["Sightseeing", "Landmark"],
            },
            {
                id: `d${i}-2`,
                time: "12:30 PM",
                title: `Lunch at ${lunchLoc.displayName.text}`,
                description: `${lunchInfo.desc} Try: ${lunchInfo.dish}. ${lunchInfo.allergy}`,
                type: "food",
                location: lunchLoc.formattedAddress,
                link: lunchLoc.googleMapsUri,
                rating: undefined,
                tags: ["Food", "Lunch", lunchLoc.cuisine || "Local"],
            },
            {
                id: `d${i}-3`,
                time: "03:00 PM",
                title: afternoonLoc.displayName.text,
                description: "Immerse yourself in local culture nearby.",
                type: "activity",
                location: afternoonLoc.formattedAddress,
                link: afternoonLoc.googleMapsUri,
                tags: ["Culture", "Museum"],
            },
            {
                id: `d${i}-coffee`,
                time: "04:30 PM",
                title: coffeeLoc.displayName.text,
                description: `Relax with a fresh coffee.`,
                type: "food",
                location: coffeeLoc.formattedAddress,
                link: coffeeLoc.googleMapsUri,
                tags: ["Coffee", "Relax"],
            },
            {
                id: `d${i}-4`,
                time: "07:00 PM",
                title: `Dinner at ${dinnerLoc.displayName.text}`,
                description: `${dinnerInfo.desc} Recommended: ${dinnerInfo.dish}. ${dinnerInfo.allergy}`,
                type: "activity",
                location: dinnerLoc.formattedAddress,
                link: dinnerLoc.googleMapsUri,
                tags: ["Dinner", "Nightlife", dinnerLoc.cuisine || "Dining"],
            }
        ];

        // Nightlife integration
        if (interests.includes("nightlife")) {
            const nightLoc = getRandom(nightlife, "Local Bar");
            activities.push({
                id: `d${i}-night`,
                time: "10:00 PM",
                title: `Night out at ${nightLoc.displayName.text}`,
                description: "Experience the vibrant nightlife nearby.",
                type: "event",
                location: nightLoc.formattedAddress,
                link: nightLoc.googleMapsUri,
                tags: ["Nightlife", "Bar"]
            });
        }

        // Calculate the actual date for this day
        let formattedDate = `Day ${i}`;
        if (startDate) {
            const currentDate = new Date(startDate);
            currentDate.setDate(currentDate.getDate() + (i - 1));
            formattedDate = currentDate.toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
                year: 'numeric'
            });
        }

        itinerary.push({ day: i, date: formattedDate, activities });
    }

    return itinerary;
}
