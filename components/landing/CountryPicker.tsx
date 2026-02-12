"use client";

import * as React from "react";
import { Check, ChevronsUpDown, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const countries = [
    { value: "turkey", label: "Turkey", flag: "🇹🇷" },
    { value: "japan", label: "Japan", flag: "🇯🇵" },
    { value: "italy", label: "Italy", flag: "🇮🇹" },
    { value: "france", label: "France", flag: "🇫🇷" },
    { value: "spain", label: "Spain", flag: "🇪🇸" },
    { value: "georgia", label: "Georgia", flag: "🇬🇪" },
    { value: "germany", label: "Germany", flag: "🇩🇪" },
    { value: "usa", label: "United States", flag: "🇺🇸" },
    { value: "uk", label: "United Kingdom", flag: "🇬🇧" },
    { value: "greece", label: "Greece", flag: "🇬🇷" },
    { value: "thailand", label: "Thailand", flag: "🇹🇭" },
    { value: "brazil", label: "Brazil", flag: "🇧🇷" },
    { value: "australia", label: "Australia", flag: "🇦🇺" },
    { value: "canada", label: "Canada", flag: "🇨🇦" },
    { value: "switzerland", label: "Switzerland", flag: "🇨🇭" },
    { value: "mexico", label: "Mexico", flag: "🇲🇽" },
    { value: "portugal", label: "Portugal", flag: "🇵🇹" },
    { value: "dubai", label: "UAE", flag: "🇦🇪" },
    { value: "croatia", label: "Croatia", flag: "🇭🇷" },
    { value: "netherlands", label: "Netherlands", flag: "🇳🇱" },
];

export function CountryPicker({ onSelect }: { onSelect: (value: string) => void }) {
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState("");
    const [search, setSearch] = useState("");

    const filtered = countries.filter((c) =>
        c.label.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="relative w-full">
            <div className="relative">
                <Input
                    placeholder="Where to? (e.g. Japan)"
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setOpen(true);
                    }}
                    onFocus={() => setOpen(true)}
                    className="pl-10 h-14 text-lg rounded-2xl border-2 border-primary/20 bg-white/50 dark:bg-secondary/10 focus:bg-white dark:focus:bg-card transition-colors focus:border-primary text-foreground font-medium placeholder:text-muted-foreground"
                />
                <Globe className="absolute left-3 top-4 text-primary w-6 h-6" />
            </div>

            <AnimatePresence>
                {open && search && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute z-10 w-full mt-2 bg-white dark:bg-card rounded-2xl shadow-xl border border-primary/10 dark:border-primary/20 overflow-hidden"
                    >
                        {/* Always allow selecting the typed text */}
                        <div
                            className="flex items-center gap-3 p-3 hover:bg-secondary/20 cursor-pointer transition-colors border-b border-border/50"
                            onClick={() => {
                                setValue(search);
                                onSelect(search);
                                setOpen(false);
                            }}
                        >
                            <span className="text-2xl">🌍</span>
                            <span className="font-medium text-lg">Travel to "{search}"</span>
                        </div>

                        {filtered.slice(0, 5).map((country) => (
                            <div
                                key={country.value}
                                className="flex items-center gap-3 p-3 hover:bg-secondary/20 cursor-pointer transition-colors"
                                onClick={() => {
                                    setValue(country.value);
                                    setSearch(country.label);
                                    onSelect(country.label);
                                    setOpen(false);
                                }}
                            >
                                <span className="text-2xl">{country.flag}</span>
                                <span className="font-medium text-lg">{country.label}</span>
                            </div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
