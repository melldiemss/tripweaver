"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "./ProgressBar";
import { QuestionCard } from "./QuestionCard";
import { surveyQuestions } from "@/lib/data/surveyQuestions";
import { useTripStore } from "@/store/useTripStore";
import { cn } from "@/lib/utils";

const variants = {
    enter: (direction: number) => {
        return {
            x: direction > 0 ? 50 : -50,
            opacity: 0,
        };
    },
    center: {
        zIndex: 1,
        x: 0,
        opacity: 1,
    },
    exit: (direction: number) => {
        return {
            zIndex: 0,
            x: direction < 0 ? 50 : -50,
            opacity: 0,
        };
    },
};

export default function SurveyController() {
    const router = useRouter();
    const updateSurvey = useTripStore((state) => state.updateSurvey);
    const surveyState = useTripStore((state) => state.survey);

    const [currentStep, setCurrentStep] = useState(0);
    const [direction, setDirection] = useState(0);
    const [isGenerating, setIsGenerating] = useState(false);

    const currentQuestion = surveyQuestions[currentStep];
    const totalSteps = surveyQuestions.length;

    const handleSelect = (value: string) => {
        // Map question ID to store key logic
        // Simplified mapping for now, assuming IDs match store keys somewhat or using generic update
        // In prod, would have a strict mapping

        // For multi-select
        if (currentQuestion.type === "multi") {
            const currentValues = (surveyState as any)[currentQuestion.id] || [];
            const newValues = currentValues.includes(value)
                ? currentValues.filter((v: string) => v !== value)
                : [...currentValues, value];
            updateSurvey(currentQuestion.id as any, newValues);
        } else {
            updateSurvey(currentQuestion.id as any, value);
            // Auto advance for single select after delay? Maybe optional
        }
    };

    const selectedValue = (surveyState as any)[currentQuestion.id];
    const canProceed = currentQuestion.type === "multi"
        ? selectedValue?.length > 0
        : !!selectedValue;

    const handleNext = () => {
        if (currentStep < totalSteps - 1) {
            setDirection(1);
            setCurrentStep((prev) => prev + 1);
        } else {
            finishSurvey();
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setDirection(-1);
            setCurrentStep((prev) => prev - 1);
        }
    };

    const finishSurvey = () => {
        setIsGenerating(true);
        // Simulate generation delay and transition
        setTimeout(() => {
            router.push("/plan");
        }, 2000);
    };

    if (isGenerating) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-6">
                <motion.div
                    animate={{ scale: [1, 0.9, 1], rotate: [0, -5, 5, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                >
                    <Briefcase className="w-24 h-24 text-primary" />
                </motion.div>
                <motion.h2
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-2xl font-bold font-heading"
                >
                    Packing your itinerary...
                </motion.h2>
            </div>
        );
    }

    return (
        <div className="w-full max-w-2xl mx-auto flex flex-col min-h-[600px]">
            <div className="mb-8 space-y-2">
                <div className="flex justify-between text-sm text-muted-foreground font-medium">
                    <span>Step {currentStep + 1} of {totalSteps}</span>
                    <span>Let's get to know you</span>
                </div>
                <ProgressBar current={currentStep} total={totalSteps} />
            </div>

            <div className="flex-1 relative overflow-hidden">
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                    <motion.div
                        key={currentStep}
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.3 }}
                        className="w-full"
                    >
                        <QuestionCard
                            data={currentQuestion}
                            selected={selectedValue}
                            onSelect={handleSelect}
                        />
                    </motion.div>
                </AnimatePresence>
            </div>

            <div className="flex justify-between items-center mt-8 pt-6 border-t border-border/50">
                <Button
                    variant="ghost"
                    onClick={handleBack}
                    disabled={currentStep === 0}
                    className={cn(currentStep === 0 && "invisible")}
                >
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back
                </Button>

                <Button
                    onClick={handleNext}
                    disabled={!canProceed}
                    size="lg"
                    className="rounded-full px-8"
                >
                    {currentStep === totalSteps - 1 ? "Finish" : "Next"}
                    {currentStep !== totalSteps - 1 ? <ArrowRight className="w-4 h-4 ml-2" /> : null}
                </Button>
            </div>
        </div>
    );
}

