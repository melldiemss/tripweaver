import { create } from 'zustand';

type TripState = {
    dates: {
        start: Date | null;
        end: Date | null;
    };
    country: string | null;
    location: {
        address: string;
        lat: number;
        lng: number;
    } | null;
    survey: {
        preferences: string[];
        pace: string;
        interests: string[];
        budget: string;
        companions: string;
    };
    setDates: (start: Date | null, end: Date | null) => void;
    setCountry: (country: string) => void;
    setLocation: (location: TripState['location']) => void;
    updateSurvey: (key: keyof TripState['survey'], value: any) => void;
    reset: () => void;
};

export const useTripStore = create<TripState>((set) => ({
    dates: { start: null, end: null },
    country: null,
    location: null,
    survey: {
        preferences: [],
        pace: '',
        interests: [],
        budget: '',
        companions: ''
    },
    setDates: (start, end) => set((state) => ({ dates: { ...state.dates, start, end } })),
    setCountry: (country) => set({ country }),
    setLocation: (location) => set({ location }),
    updateSurvey: (key, value) => set((state) => ({
        survey: { ...state.survey, [key]: value }
    })),
    reset: () => set({
        dates: { start: null, end: null },
        country: null,
        location: null,
        survey: {
            preferences: [],
            pace: '',
            interests: [],
            budget: '',
            companions: ''
        }
    })
}));
