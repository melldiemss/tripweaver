"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import PageTransition from "@/components/shared/PageTransition";
import { useTripStore } from "@/store/useTripStore";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

// Dynamic import for Leaflet map to avoid window is not defined error
const LeafletMap = dynamic(() => import("@/components/accommodation/LeafletMap"), {
    ssr: false,
    loading: () => (
        <div className="w-full h-[60vh] md:h-[70vh] rounded-3xl bg-muted animate-pulse flex items-center justify-center text-muted-foreground">
            Loading Map...
        </div>
    ),
});

export default function AccommodationPage() {
    const router = useRouter();
    const setLocation = useTripStore((state) => state.setLocation);
    const country = useTripStore((state) => state.country); // Get country from store

    const handleConfirm = (data: { name: string, lat: number, lng: number }) => {
        setLocation({
            address: data.name,
            lat: data.lat,
            lng: data.lng
        });

        // Transition to Survey
        router.push("/survey");
    };

    return (
        <PageTransition>
            <div className="min-h-screen flex flex-col items-center justify-center p-6 space-y-8 bg-background relative overflow-hidden">

                {/* The original motion.div with h1 and p is replaced by the new structure */}
                {/* <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center space-y-2 z-10"
                >
                    <h1 className="text-4xl md:text-5xl font-bold font-heading text-primary">Where will you stay?</h1>
                    <p className="text-lg text-muted-foreground">Pick your base for the adventure.</p>
                </motion.div> */}

                <div className="w-full max-w-5xl z-10">
                    <div className="max-w-6xl mx-auto space-y-6">
                        <div className="flex items-center gap-4">
                            <Button variant="ghost" className="rounded-full" onClick={() => router.back()}>
                                <ArrowLeft className="w-6 h-6" />
                            </Button>
                            <div>
                                <h1 className="text-3xl md:text-4xl font-heading font-bold">Where will you stay?</h1>
                                <p className="text-muted-foreground">Pick a base for your adventures in {country}</p>
                            </div>
                        </div>

                        <LeafletMap onConfirm={handleConfirm} />
                    </div>
                </div>

                {/* Decorative Background Elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -z-10" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
            </div>
        </PageTransition>
    );
}
