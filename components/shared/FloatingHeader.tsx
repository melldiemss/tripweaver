"use client";

import { useTripStore } from "@/store/useTripStore";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export function FloatingHeader() {
    const router = useRouter();
    const reset = useTripStore((state) => state.reset);

    const handleLogoClick = () => {
        reset();
        router.push("/");
    };

    return (
        <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed top-0 left-0 p-6 z-50 pointer-events-none"
        >
            <button
                onClick={handleLogoClick}
                className="pointer-events-auto flex items-center gap-2 group"
            >
                <div className="flex items-center gap-0.5 font-heading text-3xl font-extrabold tracking-tight drop-shadow-sm group-hover:scale-105 transition-transform duration-300">
                    <span className="text-2xl mr-1">🌍</span>
                    <span className="text-pink-600">Trip</span>
                    <span className="text-secondary-foreground dark:text-blue-500">Weaver</span>
                </div>
            </button>
        </motion.header>
    );
}
