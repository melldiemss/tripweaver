"use client";

import * as React from "react";
import { MapPin, Search, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "framer-motion";

export interface LocationResult {
    lat: string;
    lon: string;
    display_name: string;
}

interface StayInputProps {
    onSelect: (location: LocationResult) => void;
}

export function StayInput({ onSelect }: StayInputProps) {
    const [query, setQuery] = React.useState("");
    const [results, setResults] = React.useState<LocationResult[]>([]);
    const [loading, setLoading] = React.useState(false);
    const [open, setOpen] = React.useState(false);

    // simple debounce implementation if not available
    React.useEffect(() => {
        const timer = setTimeout(async () => {
            if (query.length < 3) return;

            setLoading(true);
            try {
                const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`);
                if (res.ok) {
                    const data = await res.json();
                    setResults(data);
                    setOpen(true);
                }
            } catch (e) {
                console.error("Nominatim search error", e);
            } finally {
                setLoading(false);
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [query]);

    return (
        <div className="relative w-full max-w-lg mx-auto">
            <div className="relative">
                <Input
                    placeholder="Enter your Hotel or Address..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="pl-10 h-14 text-lg rounded-2xl border-2 border-primary/20 bg-white/50 focus:bg-white transition-colors focus:border-primary text-foreground font-medium"
                />
                {loading ? (
                    <Loader2 className="absolute left-3 top-4 text-primary w-6 h-6 animate-spin" />
                ) : (
                    <MapPin className="absolute left-3 top-4 text-primary w-6 h-6" />
                )}
            </div>

            <AnimatePresence>
                {open && results.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute z-10 w-full mt-2 bg-white rounded-2xl shadow-xl border border-primary/10 overflow-hidden max-h-60 overflow-y-auto"
                    >
                        {results.map((item, i) => (
                            <div
                                key={i}
                                className="flex items-start gap-3 p-3 hover:bg-secondary/20 cursor-pointer transition-colors border-b border-border/50 last:border-0"
                                onClick={() => {
                                    onSelect(item);
                                    setQuery(item.display_name.split(",")[0]); // Show short name
                                    setOpen(false);
                                }}
                            >
                                <MapPin className="w-5 h-5 text-muted-foreground mt-1 shrink-0" />
                                <div className="text-sm text-foreground">
                                    <span className="font-semibold block text-base">{item.display_name.split(",")[0]}</span>
                                    <span className="text-muted-foreground">{item.display_name.split(",").slice(1).join(",")}</span>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
