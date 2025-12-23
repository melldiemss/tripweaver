"use client";

import SurveyController from "@/components/survey/SurveyController";
import PageTransition from "@/components/shared/PageTransition";

export default function SurveyPage() {
    return (
        <PageTransition>
            <div className="min-h-screen py-10 px-4 flex items-center justify-center bg-background">
                <SurveyController />
            </div>
        </PageTransition>
    );
}
