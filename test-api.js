const GOOGLE_MAPS_KEY = "AIzaSyArWqhQUZUmsdCCYiUSTgEmfpHGR9qjP2k"; // Hardcoded for this test script ONLY
const BASE_URL = "https://places.googleapis.com/v1/places:searchText";

async function testPlaceFetch() {
    console.log("Testing API with key: " + GOOGLE_MAPS_KEY);
    try {
        const response = await fetch(BASE_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-Goog-Api-Key": GOOGLE_MAPS_KEY,
                "X-Goog-FieldMask": "places.displayName,places.formattedAddress,places.rating,places.googleMapsUri,places.primaryType,places.priceLevel",
            },
            body: JSON.stringify({
                textQuery: "restaurant in USA",
                maxResultCount: 5,
            }),
        });

        if (!response.ok) {
            console.error("API Error Status:", response.status);
            console.error("API Error Text:", await response.text());
        } else {
            const data = await response.json();
            console.log("Success! Data received:", JSON.stringify(data, null, 2));
        }
    } catch (error) {
        console.error("Fetch failed:", error);
    }
}

testPlaceFetch();
