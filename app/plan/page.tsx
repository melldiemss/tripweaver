"use client";

import { useEffect, useState } from "react";
import { useTripStore } from "@/store/useTripStore";
import { generateLiveItinerary, DayPlan } from "@/lib/liveItinerary";
import { DayTimeline } from "@/components/itinerary/DayTimeline";
import PageTransition from "@/components/shared/PageTransition";
import { Button } from "@/components/ui/button";
import { Download, Share2, Loader2, MapPin, Building2 } from "lucide-react";
import { motion } from "framer-motion";
import { StayInput, LocationResult } from "@/components/itinerary/StayInput";
import { MovieSection } from "@/components/itinerary/MovieSection";

export default function PlanPage() {
    const country = useTripStore((state) => state.country);
    const survey = useTripStore((state) => state.survey);
    const savedLocation = useTripStore((state) => state.location);
    const dates = useTripStore((state) => state.dates);

    // State
    // Initialize from store if available to skip local input
    const [itinerary, setItinerary] = useState<DayPlan[] | null>(null);
    const [loading, setLoading] = useState(false);
    const [stayLocation, setStayLocation] = useState<LocationResult | null>(
        savedLocation && savedLocation.lat !== 0
            ? { lat: String(savedLocation.lat), lon: String(savedLocation.lng), display_name: savedLocation.address }
            : null
    );
    const [generationStarted, setGenerationStarted] = useState(!!(savedLocation && savedLocation.lat !== 0));

    // Trigger generation only when stayLocation is picked OR skipped
    useEffect(() => {
        async function fetchItinerary() {
            if (country && survey && stayLocation && !itinerary) {
                setLoading(true);
                try {
                    const data = await generateLiveItinerary(
                        country,
                        survey.preferences,
                        { lat: stayLocation.lat, lon: stayLocation.lon },
                        dates.start || undefined,
                        dates.end || undefined
                    );
                    setItinerary(data);
                } catch (err) {
                    console.error("Failed to generate itinerary", err);
                } finally {
                    setLoading(false);
                }
            }
        }

        if (generationStarted && stayLocation) {
            fetchItinerary();
        }
    }, [country, survey, stayLocation, generationStarted, itinerary]);

    const handlePrintOrDownload = () => {
        window.print();
    };

    const handleStaySelect = (loc: LocationResult) => {
        setStayLocation(loc);
        setGenerationStarted(true);
    };

    const handleSkipStay = () => {
        // Mock a generic center if skipped, or just pass null to let generator handle city-wide
        setGenerationStarted(true);
        setLoading(true); // Manually trigger load state for city-wide fallback
        generateLiveItinerary(
            country!,
            survey!.preferences,
            undefined,
            dates.start || undefined,
            dates.end || undefined
        )
            .then(data => { setItinerary(data); setLoading(false); });
    };

    if (!country) return null; // Should redirect

    // Step 1: Ask for Stay Location (if not yet started)
    if (!generationStarted) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background relative overflow-hidden">
                <div className="max-w-xl w-full text-center space-y-8 z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                    >
                        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Building2 className="w-10 h-10 text-primary" />
                        </div>
                        <h1 className="text-4xl font-bold font-heading">Where are you staying in {country}?</h1>
                        <p className="text-muted-foreground text-lg">
                            To create a smart, walkable itinerary, we need your starting point.
                            We'll find the best spots specifically around your hotel.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
                        className="bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-white/50"
                    >
                        <StayInput onSelect={handleStaySelect} />

                        <div className="mt-6">
                            <button
                                onClick={handleSkipStay}
                                className="text-sm text-muted-foreground hover:text-primary transition-colors underline"
                            >
                                Skip, just give me a general plan for the city
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        );
    }


    if (loading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-6 bg-background">
                <Loader2 className="w-12 h-12 text-primary animate-spin" />
                <h2 className="text-2xl font-bold font-heading text-foreground">Crafting your perfect {country} trip...</h2>
                <p className="text-muted-foreground">Finding the best spots just for you.</p>
            </div>
        );
    }

    if (!itinerary) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-6">
                <div className="text-4xl">🗺️</div>
                <h2 className="text-2xl font-bold font-heading">No trip plan found</h2>
                <p className="text-muted-foreground">It seems we lost your travel details.</p>
                <Button onClick={() => window.location.href = "/"} size="lg" className="rounded-full">
                    Start New Adventure
                </Button>
            </div>
        );
    }

    return (
        <PageTransition>
            <div className="min-h-screen bg-background pb-20">
                {/* Hero Header */}
                <div className="relative h-64 md:h-80 bg-primary/10 overflow-hidden flex items-center justify-center print:h-40 print:bg-white">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background print:hidden" />
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center z-10 px-4"
                    >
                        <h1 className="text-5xl md:text-7xl font-extrabold font-heading mb-6 drop-shadow-sm tracking-tight text-gray-900 print:text-4xl print:mb-2 print:text-black">
                            <span className="text-pink-600 print:text-black">TRIP TO</span> <span className="text-blue-600 print:text-black">{country?.toUpperCase()}</span>
                        </h1>
                        <p className="text-2xl md:text-3xl font-medium text-gray-900 drop-shadow-md bg-white/30 backdrop-blur-sm py-2 px-6 rounded-full inline-block print:hidden">
                            Your personalized adventure awaits!
                        </p>
                    </motion.div>
                </div>

                <div className="max-w-4xl mx-auto px-6 -mt-10 relative z-20 space-y-12 print:mt-0 print:px-0">

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex justify-end gap-3 no-print"
                    >
                        <Button variant="outline" size="sm" className="bg-white/80 backdrop-blur-sm text-pink-600 hover:text-pink-700 border-pink-200">
                            <Share2 className="w-4 h-4 mr-2" /> Share
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            className="bg-white/80 backdrop-blur-sm text-pink-600 hover:text-pink-700 border-pink-200"
                            onClick={handlePrintOrDownload}
                        >
                            <Download className="w-4 h-4 mr-2" /> Print / Save as PDF
                        </Button>
                    </motion.div>

                    <div className="space-y-12">
                        {itinerary.map((day, index) => (
                            <DayTimeline
                                key={day.day}
                                day={day}
                                // Shuffle is currently disabled in live mode to keep it simple, or implement fetching single new place
                                onShuffle={() => console.log("Shuffle not implemented for live mode yet")}
                            />
                        ))}
                    </div>

                    <MovieSection country={country} />

                    <div className="text-center pt-16 pb-12 space-y-4 print:break-inside-avoid">
                        <div className="inline-block p-6 rounded-2xl bg-white/50 backdrop-blur-sm border border-pink-100 shadow-sm print:border-none print:shadow-none">
                            <h3 className="text-2xl md:text-3xl font-heading font-bold text-gray-800 mb-2">
                                Have a great trip! I hope you enjoy the plan ✈️🌍
                            </h3>
                            <p className="text-muted-foreground print:text-gray-600">
                                Safe travels from the TripWeaver team.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
}
