"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Question } from "@/lib/data/surveyQuestions";

interface QuestionCardProps {
    data: Question;
    selected: string | string[];
    onSelect: (value: string) => void;
}

export function QuestionCard({ data, selected, onSelect }: QuestionCardProps) {
    const isSelected = (value: string) => {
        if (Array.isArray(selected)) {
            return selected.includes(value);
        }
        return selected === value;
    };

    return (
        <div className="space-y-6 w-full max-w-xl mx-auto">
            <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={data.id + "-title"}
                className="text-3xl md:text-4xl font-heading font-bold text-center mb-8"
            >
                {data.question}
            </motion.h2>

            <div className="grid grid-cols-1 gap-4">
                {data.options.map((option, index) => (
                    <motion.div
                        key={option.value}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Card
                            className={cn(
                                "p-4 flex items-center gap-4 cursor-pointer transition-all hover:scale-[1.02] border-2 relative overflow-hidden",
                                isSelected(option.value)
                                    ? "border-primary bg-primary !text-black shadow-lg ring-1 ring-primary font-bold"
                                    : "border-transparent bg-card hover:border-primary/20"
                            )}
                            style={{
                                backgroundColor: isSelected(option.value) ? "var(--primary)" : undefined,
                                color: isSelected(option.value) ? "#000000" : undefined
                            }}
                            onClick={() => onSelect(option.value)}
                        >
                            <span
                                className="text-3xl"
                                style={{
                                    color: isSelected(option.value)
                                        ? "#f28080ff"
                                        : undefined
                                }}
                            >
                                {option.icon}
                            </span>

                            <span
                                className={cn(
                                    "text-lg font-medium",
                                    isSelected(option.value) && "text-black"
                                )}
                            >
                                {option.label}
                            </span>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
