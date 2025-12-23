"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Calendar, Plane } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { CountryPicker } from "./CountryPicker";
import { useTripStore } from "@/store/useTripStore";
import { useRouter } from "next/navigation";

export default function Hero() {
    const router = useRouter();
    const setCountry = useTripStore((state) => state.setCountry);
    const [selectedCountry, setSelectedCountry] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleStart = () => {
        if (!selectedCountry) return;
        setIsLoading(true);
        setCountry(selectedCountry);

        // Simulate slight delay for animation
        setTimeout(() => {
            router.push("/accommodation");
        }, 450);
    };

    return (
        <div className="relative min-h-screen flex flex-col items-center justify-center p-6 text-center overflow-hidden">

            {/* Background Clouds Animation */}
            <motion.div
                animate={{ x: [0, 100, 0] }}
                transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                className="absolute top-20 left-10 opacity-20"
            >
                <div className="text-9xl text-primary font-bold cloud-shape">☁️</div>
            </motion.div>

            <motion.div
                animate={{ x: [0, -150, 0] }}
                transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                className="absolute top-40 right-10 opacity-10"
            >
                <div className="text-8xl text-secondary">☁️</div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isLoading ? { opacity: 0, scale: 0.95, filter: "blur(10px)" } : { opacity: 1, scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.8 }}
                className="z-10 max-w-2xl w-full space-y-8"
            >
                <div className="space-y-4">
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-bold font-heading text-primary drop-shadow-sm">
                            TripWeaver
                        </h1>
                        <p className="text-xl md:text-2xl text-muted-foreground mt-4 font-light">
                            Plan Your <span className="text-secondary-foreground dark:text-secondary font-semibold">Dream Trip</span>
                        </p>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="bg-white/90 dark:bg-card/95 backdrop-blur-xl p-8 rounded-[2.5rem] shadow-2xl border border-white/50 dark:border-primary/20 space-y-6 relative overflow-hidden ring-1 ring-primary/10"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 pointer-events-none" />
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2 text-left">
                            <label className="text-sm font-semibold text-muted-foreground ml-2">Depart</label>
                            <div className="relative">
                                <input type="date" className="w-full h-14 pl-12 rounded-2xl border-2 border-primary/20 bg-white/50 dark:bg-secondary/10 focus:bg-white dark:focus:bg-card transition-colors focus:border-primary outline-none text-foreground font-medium" />
                                <Calendar className="absolute left-4 top-4 text-primary w-6 h-6" />
                            </div>
                        </div>
                        <div className="space-y-2 text-left">
                            <label className="text-sm font-semibold text-muted-foreground ml-2">Return</label>
                            <div className="relative">
                                <input type="date" className="w-full h-14 pl-12 rounded-2xl border-2 border-primary/20 bg-white/50 dark:bg-secondary/10 focus:bg-white dark:focus:bg-card transition-colors focus:border-primary outline-none text-foreground font-medium" />
                                <Calendar className="absolute left-4 top-4 text-primary w-6 h-6" />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2 text-left">
                        <label className="text-sm font-semibold text-muted-foreground ml-2">Destintation</label>
                        <CountryPicker onSelect={setSelectedCountry} />
                    </div>

                    <Button
                        size="lg"
                        className="w-full text-xl h-16 rounded-2xl group"
                        onClick={handleStart}
                        disabled={!selectedCountry || isLoading}
                    >
                        {isLoading ? "Preparing..." : "Start the Adventure"}
                        <Plane className={cn("ml-2 w-6 h-6 transition-transform", isLoading ? "animate-pulse" : "group-hover:translate-x-1 group-hover:-translate-y-1")} />
                    </Button>

                </motion.div>

                {/* Airplane Transition Element (Hidden until triggered) */}
                <AnimatePresence>
                    {isLoading && (
                        <motion.div
                            initial={{ x: "-100vw", y: "100vh", rotate: 45, scale: 0.8, opacity: 0 }}
                            animate={{
                                x: "100vw",
                                y: "-100vh",
                                scale: 1.2,
                                opacity: 1,
                            }}
                            transition={{
                                duration: 0.5,
                                ease: "easeInOut"
                            }}
                            className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center"
                        >
                            <Plane className="w-64 h-64 text-primary drop-shadow-2xl" />
                        </motion.div>
                    )}
                </AnimatePresence>

            </motion.div>
        </div>
    );
}
