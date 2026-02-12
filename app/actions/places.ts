"use server";

// OpenStreetMap (Nominatim) for Geocoding
const NOMINATIM_BASE_URL = "https://nominatim.openstreetmap.org/search";
// Overpass API for Places
const OVERPASS_API_URL = "https://overpass-api.de/api/interpreter";

interface PlaceResult {
    displayName: { text: string };
    formattedAddress: string;
    rating?: number;
    googleMapsUri: string;
    primaryType?: string;
    cuisine?: string;
    website?: string;
}

// 1. Get Coordinates for a City/Location
async function fetchCoordinates(query: string) {
    try {
        const url = `${NOMINATIM_BASE_URL}?q=${encodeURIComponent(query)}&format=json&limit=1`;
        const response = await fetch(url, {
            headers: { "User-Agent": "TripWeaver/1.0" } // Required by Nominatim
        });
        const data = await response.json();

        if (data && data.length > 0) {
            return {
                lat: data[0].lat,
                lon: data[0].lon,
                displayName: data[0].display_name
            };
        }
        return null;
    } catch (error) {
        console.error("Nominatim Geocoding Error:", error);
        return null;
    }
}

// 2. Fetch Places using Overpass API
export async function fetchPlaces(
    queryOrCoords: string | { lat: number; lon: number },
    type: "restaurant" | "cafe" | "bar" | "tourist_attraction" | "museum" = "restaurant",
    radius: number = 5000
): Promise<PlaceResult[]> {

    let coords: { lat: number | string; lon: number | string; displayName?: string } | null = null;

    if (typeof queryOrCoords === "string") {
        coords = await fetchCoordinates(queryOrCoords);
    } else {
        coords = queryOrCoords;
    }

    if (!coords) {
        console.warn(`Could not determine coordinates.`);
        return [];
    }

    // Map internal types to Overpass QL tags
    let tagQuery = "";
    switch (type) {
        case "restaurant": tagQuery = `["amenity"="restaurant"]`; break;
        case "cafe": tagQuery = `["amenity"="cafe"]`; break;
        case "bar": tagQuery = `["amenity"~"bar|pub"]`; break;
        case "tourist_attraction": tagQuery = `["tourism"~"attraction|artwork|viewpoint"]`; break;
        case "museum": tagQuery = `["tourism"="museum"]`; break;
        default: tagQuery = `["amenity"="restaurant"]`;
    }

    // Query: Search within Radius (default 5000m)
    const overpassQuery = `
    [out:json][timeout:10];
    (
      node${tagQuery}(around:${radius},${coords.lat},${coords.lon});
      way${tagQuery}(around:${radius},${coords.lat},${coords.lon});
    );
    out center 10;
  `;

    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s strict timeout

        const response = await fetch(OVERPASS_API_URL, {
            method: "POST",
            body: `data=${encodeURIComponent(overpassQuery)}`,
            signal: controller.signal
        }).finally(() => clearTimeout(timeoutId));

        if (!response.ok) return [];

        const data = await response.json();
        if (!data.elements) return [];

        // Map Overpass results
        return data.elements.map((el: any) => {
            const name = el.tags?.name || "Local Spot";
            const lat = el.lat || el.center?.lat;
            const lon = el.lon || el.center?.lon;
            const street = el.tags?.["addr:street"] || "";
            const city = el.tags?.["addr:city"] || "";

            // Intelligence Tags
            const cuisine = el.tags?.cuisine || null;
            const website = el.tags?.website || null;

            return {
                displayName: { text: name },
                formattedAddress: [street, city].filter(Boolean).join(", ") || "Nearby",
                rating: undefined, // OSM has no ratings
                googleMapsUri: `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`,
                primaryType: type,
                // Extra data for intelligence
                cuisine: cuisine,
                website: website
            } as PlaceResult;
        }).filter((p: PlaceResult) => p.displayName.text !== "Local Spot");

    } catch (error) {
        console.error("Overpass API Error:", error);
        return [];
    }
}
