"use client";

import { motion } from "framer-motion";
import { Film, Star } from "lucide-react";
import { Card } from "@/components/ui/card";

// Static database of movies
// In a real app, this would come from an API (TMDB, OMDB)
const MOVIE_DATABASE: Record<string, Array<{ title: string; year: string; vibe: string; image?: string }>> = {
    "france": [
        { title: "Amélie", year: "2001", vibe: "Whimsical & Romantic Paris" },
        { title: "Midnight in Paris", year: "2011", vibe: "Nostalgic & Artistic" },
        { title: "Ratatouille", year: "2007", vibe: "Culinary Animation" },
        { title: "Inception", year: "2010", vibe: "Mind-bending Action" },
        { title: "Before Sunset", year: "2004", vibe: "Walk & Talk Romance" },
        { title: "Intouchables", year: "2011", vibe: "Heartwarming Friendship" },
        { title: "Moulin Rouge!", year: "2001", vibe: "Musical Extravaganza" },
        { title: "The Da Vinci Code", year: "2006", vibe: "Historical Mystery" },
    ],
    "japan": [
        { title: "Lost in Translation", year: "2003", vibe: "Melancholic Tokyo Nightlife" },
        { title: "Spirited Away", year: "2001", vibe: "Magical Realism" },
        { title: "The Last Samurai", year: "2003", vibe: "Historical Epic" },
        { title: "Your Name", year: "2016", vibe: "Beautiful Animation" },
        { title: "Tokyo Drift", year: "2006", vibe: "Underground Racing" },
        { title: "Kill Bill: Vol. 1", year: "2003", vibe: "Stylized Action" },
        { title: "Memoirs of a Geisha", year: "2005", vibe: "Period Drama" },
        { title: "Godzilla", year: "1954", vibe: "Classic Monster" },
    ],
    "italy": [
        { title: "Roman Holiday", year: "1953", vibe: "Classic Romance" },
        { title: "The Godfather", year: "1972", vibe: "Sicily Crime Drama" },
        { title: "Gladiator", year: "2000", vibe: "Ancient Rome Epic" },
        { title: "La Dolce Vita", year: "1960", vibe: "Rome High Society" },
        { title: "Call Me by Your Name", year: "2017", vibe: "Summer Romance" },
        { title: "Under the Tuscan Sun", year: "2003", vibe: "Countryside Escape" },
        { title: "Angels & Demons", year: "2009", vibe: "Vatican Thriller" },
        { title: "The Tourist", year: "2010", vibe: "Venice Mystery" },
    ],
    "uk": [
        { title: "Harry Potter", year: "2001-2011", vibe: "Magical London" },
        { title: "Sherlock Holmes", year: "2009", vibe: "Victorian Mystery" },
        { title: "Notting Hill", year: "1999", vibe: "Romance in London" },
        { title: "Love Actually", year: "2003", vibe: "Christmas in London" },
        { title: "Skyfall", year: "2012", vibe: "007 Action" },
        { title: "The Crown", year: "2016-", vibe: "Royal Drama" },
        { title: "Paddington via London", year: "2014", vibe: "Family Fun" },
        { title: "Kingsman", year: "2014", vibe: "Spy Action" },
    ],
    "usa": [
        { title: "Friends (Set in NY)", year: "1994-2004", vibe: "Sitcom Classic" },
        { title: "La La Land", year: "2016", vibe: "Los Angeles Musical" },
        { title: "The Dark Knight", year: "2008", vibe: "Chicago Gotham" },
        { title: "Spider-Man", year: "2002", vibe: "NYC Superhero" },
        { title: "Forrest Gump", year: "1994", vibe: "Cross-Country Journey" },
        { title: "The Hangover", year: "2009", vibe: "Vegas Comedy" },
        { title: "Pulp Fiction", year: "1994", vibe: "LA Crime" },
        { title: "Rocky", year: "1976", vibe: "Philadelphia Spirit" },
    ],
    "spain": [
        { title: "Vicky Cristina Barcelona", year: "2008", vibe: "Artistic Romance" },
        { title: "Pan's Labyrinth", year: "2006", vibe: "Dark Fantasy" },
        { title: "The Others", year: "2001", vibe: "Gothic Horror" },
        { title: "Money Heist", year: "2017", vibe: "Heist Thriller" },
    ],
    // Fallback or generic
    "default": [
        { title: "Local Documentaries", year: "Various", vibe: "Learn about the culture" },
        { title: "Travel Vlogs", year: "YouTube", vibe: "See the sights" },
        { title: "International Hits", year: "Any", vibe: "Global blockbusters" },
    ]
};

export function MovieSection({ country }: { country: string }) {
    if (!country) return null;

    const key = country.toLowerCase();
    // Simple flexible matching: check if key is in database, or if database keys are in country string
    const match = Object.keys(MOVIE_DATABASE).find(k => key.includes(k) || k.includes(key));
    const movies = match ? MOVIE_DATABASE[match] : MOVIE_DATABASE["default"];

    // If we only matched default and the country name is known, maybe try to be generic but nice
    const displayCountry = country.charAt(0).toUpperCase() + country.slice(1);

    return (
        <section className="py-12 bg-zinc-900 text-zinc-100 rounded-3xl overflow-hidden relative my-12 print:break-inside-avoid shadow-2xl">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10" />

            <div className="relative z-10 px-8">
                <div className="flex items-center gap-3 mb-8">
                    <Film className="w-8 h-8 text-pink-500" />
                    <h2 className="text-3xl font-heading font-bold">
                        Set the Scene: Movies Filmed in {displayCountry}
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {movies.slice(0, 8).map((movie, index) => (
                        <motion.div
                            key={movie.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="bg-white/5 border-white/10 p-5 hover:bg-white/10 transition-colors h-full flex flex-col justify-between backdrop-blur-sm group">
                                <div>
                                    <h3 className="text-xl font-bold font-heading text-white group-hover:text-pink-400 transition-colors">
                                        {movie.title}
                                    </h3>
                                    <p className="text-zinc-400 text-sm mt-1">{movie.year}</p>
                                </div>
                                <div className="mt-4 pt-4 border-t border-white/5">
                                    <p className="text-sm font-medium text-zinc-300 italic flex gap-2 items-center">
                                        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                                        {movie.vibe}
                                    </p>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                <p className="text-center text-zinc-500 text-sm mt-8">
                    * Watch these before you go to get in the mood!
                </p>
            </div>
        </section>
    );
}
