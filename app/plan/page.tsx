"use client";

import { useEffect, useState } from "react";
import { useTripStore } from "@/store/useTripStore";
import { generateItinerary, DayPlan } from "@/lib/dummyData";
import { DayTimeline } from "@/components/itinerary/DayTimeline";
import PageTransition from "@/components/shared/PageTransition";
import { Button } from "@/components/ui/button";
import { Download, Share2 } from "lucide-react";
import { motion } from "framer-motion";

export default function PlanPage() {
    const country = useTripStore((state) => state.country);
    const survey = useTripStore((state) => state.survey);
    const [itinerary, setItinerary] = useState<DayPlan[] | null>(null);

    useEffect(() => {
        if (country && survey) {
            // Simulate API call
            const data = generateItinerary(country, survey.preferences);
            setItinerary(data);
        }
    }, [country, survey]);

    const handleShuffle = (dayIndex: number, activityId: string) => {
        if (!itinerary || !country || !survey) return;

        const updatedItinerary = [...itinerary];
        const day = updatedItinerary[dayIndex];
        const activityIndex = day.activities.findIndex(a => a.id === activityId);

        if (activityIndex === -1) return;

        const activity = day.activities[activityIndex];

        // Determine category based on activity type/title mapping
        let category: "landmarks" | "lunch" | "dinner" | "cafes" | "culture" | "nightlife" = "landmarks";

        if (activity.title.includes("Lunch")) category = "lunch";
        else if (activity.title.includes("Dinner")) category = "dinner";
        else if (activity.title.includes("Night out")) category = "nightlife";
        else if (activity.title === activity.location) {
            // It was likely a landmark/culture/cafe that was just the name
            // We need to guess category from original type or id if we can't from title
            // But simpler: just check tags/type
            if (activity.type === 'food') category = "cafes";
            else category = "landmarks"; // fallback
        }
        else if (activity.tags?.includes("Culture")) category = "culture";
        else if (activity.tags?.includes("Dessert")) category = "cafes";

        // Import this dynamically or assume it's available via module scope if we imported 'getRandomLocation'
        // For now, I'll need to make sure I import it at the top
        const newLocation = require("@/lib/dummyData").getRandomLocation(
            country,
            category,
            [activity.location || ""] // Exclude current
        );

        // reconstruct title if it was dynamic
        let newTitle = newLocation;
        if (category === "lunch") newTitle = `Lunch at ${newLocation}`;
        if (category === "dinner") newTitle = `Dinner at ${newLocation}`;
        if (category === "nightlife") newTitle = `Night out at ${newLocation}`;

        updatedItinerary[dayIndex].activities[activityIndex] = {
            ...activity,
            title: newTitle,
            location: newLocation
        };

        setItinerary(updatedItinerary);
    };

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
                <div className="relative h-64 md:h-80 bg-primary/10 overflow-hidden flex items-center justify-center">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center z-10 px-4"
                    >
                        <h1 className="text-5xl md:text-7xl font-extrabold font-heading mb-6 drop-shadow-sm tracking-tight text-gray-900">
                            <span className="text-pink-600">TRIP TO</span> <span className="text-blue-600">{country?.toUpperCase()}</span>
                        </h1>
                        <p className="text-2xl md:text-3xl font-medium text-gray-900 drop-shadow-md bg-white/30 backdrop-blur-sm py-2 px-6 rounded-full inline-block">
                            Your personalized adventure awaits!
                        </p>
                    </motion.div>
                </div>

                <div className="max-w-4xl mx-auto px-6 -mt-10 relative z-20 space-y-12">

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex justify-end gap-3"
                    >
                        <Button variant="outline" size="sm" className="bg-white/80 backdrop-blur-sm text-pink-600 hover:text-pink-700 border-pink-200">
                            <Share2 className="w-4 h-4 mr-2" /> Share
                        </Button>
                        <Button variant="outline" size="sm" className="bg-white/80 backdrop-blur-sm text-pink-600 hover:text-pink-700 border-pink-200">
                            <Download className="w-4 h-4 mr-2" /> PDF
                        </Button>
                    </motion.div>

                    <div className="space-y-12">
                        {itinerary.map((day, index) => (
                            <DayTimeline
                                key={day.day}
                                day={day}
                                onShuffle={(activityId) => handleShuffle(index, activityId)}
                            />
                        ))}
                    </div>

                    <div className="text-center pt-12 space-y-4">
                        <h3 className="text-2xl font-heading font-bold">Ready to go?</h3>
                        <Button size="lg" className="rounded-full px-8 text-lg shadow-xl">
                            Book Flights & Hotels
                        </Button>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
}
