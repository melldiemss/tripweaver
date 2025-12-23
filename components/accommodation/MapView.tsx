"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Navigation, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function MapView({ onConfirm }: { onConfirm: (location: string) => void }) {
    const [pinPosition, setPinPosition] = useState<{ x: number; y: number } | null>(null);
    const [location, setLocation] = useState("");

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate finding center
        setPinPosition({ x: 50, y: 50 });
    };

    const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setPinPosition({ x, y });
        setLocation("Custom Pin Location");
    };

    return (
        <div className="relative w-full h-[60vh] md:h-[70vh] rounded-3xl overflow-hidden shadow-xl border border-border cursor-crosshair group" onClick={handleMapClick}>
            {/* Mock Map Background */}
            {/* Mock Map Background - Google Maps Style */}
            <div className="absolute inset-0 bg-[#aad3df] overflow-hidden pointer-events-none">
                {/* Land Mass */}
                <div className="absolute inset-0 bg-white m-0 md:-m-4 overflow-hidden rotate-0 md:rotate-1 scale-105 origin-center">
                    {/* City Grid (Roads are the gaps) */}
                    <div className="w-[120%] h-[120%] -ml-10 -mt-10 grid grid-cols-4 md:grid-cols-6 gap-3 md:gap-4 p-4 -rotate-2 bg-white">
                        {Array.from({ length: 30 }).map((_, i) => (
                            <div key={i} className={cn(
                                "w-full h-32 md:h-48 rounded-md relative shadow-sm border-[0.5px] border-black/5",
                                i % 5 === 0 ? "bg-[#c5e8b7] border-[#b0d6a0]" : "bg-[#f2f4f6]", /* Parks vs Blocks */
                                i === 7 ? "bg-[#aadaff] border-[#9bcbf5]" : "" /* Water */
                            )}>
                                {/* Building footprints overlay for city blocks */}
                                {i % 5 !== 0 && i !== 7 && (
                                    <>
                                        <div className="absolute top-2 left-2 right-2 h-8 bg-[#e8eaed] rounded-[2px]" />
                                        <div className="absolute bottom-2 right-2 w-12 h-12 bg-[#e8eaed] rounded-[2px]" />
                                    </>
                                )}
                                {/* Park Paths */}
                                {i % 5 === 0 && (
                                    <div className="absolute top-1/2 left-0 w-full h-1 bg-[#b0d6a0]/50 -rotate-12" />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Floating Search Bar */}
            <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="absolute top-6 left-6 right-6 md:left-10 md:w-96 z-10"
                onClick={(e) => e.stopPropagation()}
            >
                <Card className="p-2 flex items-center gap-2 bg-white/90 backdrop-blur-md shadow-md">
                    <Search className="w-5 h-5 text-gray-500 ml-2" />
                    <form onSubmit={handleSearch} className="flex-1">
                        <input
                            className="w-full bg-transparent outline-none text-base p-1 text-gray-900 placeholder:text-gray-500 font-medium"
                            placeholder="Search hotel or address..."
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                        />
                    </form>
                    <Button variant="ghost" size="sm" onClick={() => { setPinPosition({ x: 50, y: 50 }); setLocation("Current Location"); }}>
                        <Navigation className="w-4 h-4 text-primary" />
                    </Button>
                </Card>
            </motion.div>

            {/* Pin Animation */}
            <AnimatePresence>
                {pinPosition && (
                    <motion.div
                        key="pin"
                        initial={{ y: -500, scale: 2, opacity: 0 }}
                        animate={{ y: 0, scale: 1, opacity: 1, left: `${pinPosition.x}%`, top: `${pinPosition.y}%` }}
                        exit={{ opacity: 0, scale: 0 }}
                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                        className="absolute -translate-x-1/2 -translate-y-full z-20 pointer-events-none"
                        style={{ left: `${pinPosition.x}%`, top: `${pinPosition.y}%` }}
                    >
                        <MapPin className="w-16 h-16 text-red-600 drop-shadow-2xl fill-white" />
                        <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: [1, 2, 3], opacity: [0.5, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                            className="absolute -bottom-2 left-1/2 -translate-x-1/2 nav-indicator w-6 h-2 bg-black/30 rounded-full blur-sm"
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Location Details Card (Appears after pin drop) */}
            <AnimatePresence>
                {pinPosition && (
                    <motion.div
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        className="absolute bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-80 z-20"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Card className="p-4 space-y-3 bg-white/95 backdrop-blur-xl shadow-2xl">
                            <div className="flex items-start justify-between">
                                <div>
                                    <h4 className="font-heading font-semibold text-lg text-gray-900">{location || "Selected Location"}</h4>
                                    <p className="text-sm text-gray-500">Nearby monuments: 4</p>
                                </div>
                                <Button size="sm" onClick={() => onConfirm(location || "Selected Location")}>
                                    Confirm
                                </Button>
                            </div>
                            <div className="flex gap-2 text-xs text-muted-foreground">
                                <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full">🚶 5m to center</span>
                                <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full">🚍 Bus nearby</span>
                            </div>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
