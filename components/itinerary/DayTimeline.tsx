"use client";

import { motion } from "framer-motion";
import { Activity, DayPlan } from "@/lib/dummyData";
import { Card } from "@/components/ui/card";
import { Calendar, Clock, Film, MapPin, Utensils, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

const TypeIcon = ({ type }: { type: Activity["type"] }) => {
    switch (type) {
        case "food": return <Utensils className="w-4 h-4 text-orange-500" />;
        case "movie": return <Film className="w-4 h-4 text-purple-500" />;
        case "event": return <Calendar className="w-4 h-4 text-red-500" />;
        default: return <MapPin className="w-4 h-4 text-blue-500" />;
    }
};

export function DayTimeline({ day, onShuffle }: { day: DayPlan, onShuffle: (id: string) => void }) {
    return (
        <div className="space-y-6">
            <h3 className="text-2xl font-heading font-bold text-primary sticky top-0 bg-background/80 backdrop-blur-md py-4 z-10">
                {day.date}
            </h3>

            <div className="relative border-l-2 border-primary/20 ml-6 space-y-8 pb-8">
                {day.activities.map((activity, index) => (
                    <motion.div
                        key={activity.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="relative pl-8"
                    >
                        {/* Timeline Dot */}
                        <div className="absolute left-[-9px] top-4 w-4 h-4 rounded-full bg-background border-4 border-primary" />

                        <Card className="p-4 hover:shadow-lg transition-shadow border-l-4 border-l-primary/50 group">
                            <div className="flex flex-col md:flex-row gap-4 justify-between md:items-start">
                                <div className="space-y-1 flex-1">
                                    <div className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                                        <Clock className="w-4 h-4 text-gray-500" />
                                        {activity.time}
                                        <span className="px-2 py-0.5 rounded-full bg-secondary/10 text-secondary-foreground text-xs capitalize flex items-center gap-1 font-semibold">
                                            <TypeIcon type={activity.type} />
                                            {activity.type}
                                        </span>
                                    </div>
                                    <h4 className="text-lg font-bold text-gray-900">{activity.title}</h4>

                                    {activity.location && (
                                        <div className="flex items-center gap-2 mb-1">
                                            <a
                                                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activity.location)}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-1 text-sm text-pink-600 font-bold hover:underline hover:text-pink-700 transition-colors w-fit"
                                            >
                                                <MapPin className="w-3 h-3 block" />
                                                <span>{activity.location}</span>
                                            </a>
                                            <button
                                                onClick={() => onShuffle(activity.id)}
                                                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-100 rounded-full text-gray-400 hover:text-primary"
                                                title="Suggest another place"
                                            >
                                                <RefreshCw className="w-3 h-3" />
                                            </button>
                                        </div>
                                    )}

                                    <p className="text-gray-700 text-sm">{activity.description}</p>

                                    {activity.type === 'movie' && (
                                        <div className="mt-2 p-2 bg-purple-50 rounded-lg text-xs text-purple-700 font-medium inline-block">
                                            🎬 Filmed here: {activity.meta?.movieTitle}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
