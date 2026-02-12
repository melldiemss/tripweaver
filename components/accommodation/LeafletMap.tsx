"use client";

import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, Navigation } from "lucide-react";

// Fix Leaflet default icon issue
const icon = L.icon({
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});

function LocationMarker({ position, setPosition, setLocationName }: any) {
    const map = useMap();

    useMapEvents({
        click(e) {
            setPosition(e.latlng);
            setLocationName(`Lat: ${e.latlng.lat.toFixed(4)}, Lng: ${e.latlng.lng.toFixed(4)}`);
            map.flyTo(e.latlng, map.getZoom());
        },
    });

    return position === null ? null : (
        <Marker position={position} icon={icon}></Marker>
    );
}

// Component to handle map center updates
function MapUpdater({ center }: { center: [number, number] | null }) {
    const map = useMap();
    useEffect(() => {
        if (center) {
            map.flyTo(center, 13);
        }
    }, [center, map]);
    return null;
}

export default function LeafletMap({ onConfirm }: { onConfirm: (location: { name: string, lat: number, lng: number }) => void }) {
    const [position, setPosition] = useState<L.LatLng | null>(null);
    const [locationName, setLocationName] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const [mapCenter, setMapCenter] = useState<[number, number] | null>(null);

    // Default to a central location (e.g., Paris) if no country selected, 
    // but ideally we'd use the selected country. 
    // For now, let's start at a neutral zoom or generic location.
    const defaultCenter: [number, number] = [48.8566, 2.3522]; // Paris

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchQuery) return;

        // Simple Nominatim OpenStreetMap Search
        try {
            const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}`);
            const data = await response.json();
            if (data && data.length > 0) {
                const { lat, lon, display_name } = data[0];
                const newPos = new L.LatLng(parseFloat(lat), parseFloat(lon));
                setPosition(newPos);
                setMapCenter([parseFloat(lat), parseFloat(lon)]);
                setLocationName(display_name.split(",")[0]); // Simplify name
            }
        } catch (error) {
            console.error("Search failed", error);
        }
    };

    return (
        <div className="relative w-full h-[70vh] rounded-3xl overflow-hidden shadow-2xl border border-border bg-white isolate group">

            {/* Map Layer - Full Screen */}
            <div className="absolute inset-0 z-0">
                <MapContainer
                    center={defaultCenter}
                    zoom={4}
                    className="w-full h-full"
                    zoomControl={false}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                    />
                    <LocationMarker position={position} setPosition={setPosition} setLocationName={setLocationName} />
                    <MapUpdater center={mapCenter} />
                </MapContainer>
            </div>

            {/* Top-Left Floating Search Bar */}
            <div
                className="absolute top-6 left-6 w-full max-w-sm z-[1000]"
                onMouseDown={(e) => e.stopPropagation()}
                onClick={(e) => e.stopPropagation()}
                onDoubleClick={(e) => e.stopPropagation()}
                onScroll={(e) => e.stopPropagation()}
            >
                <Card className="p-2 flex items-center gap-2 bg-white/95 backdrop-blur-md shadow-xl ring-1 ring-black/5">
                    <Search className="w-5 h-5 text-gray-500 ml-2" />
                    <form onSubmit={handleSearch} className="flex-1 flex items-center gap-2">
                        <input
                            className="w-full bg-transparent outline-none text-base p-1 text-gray-900 placeholder:text-gray-500 font-medium"
                            placeholder="Search city or place..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onMouseDown={(e) => e.stopPropagation()}
                            onTouchStart={(e) => e.stopPropagation()}
                        />
                        <Button type="submit" size="sm" className="shrink-0 rounded-lg h-8 px-3">
                            Go
                        </Button>
                    </form>
                </Card>

                {/* Selected Location Info (appears below search if selected) */}
                {position && (
                    <div className="mt-2 p-3 bg-white/95 backdrop-blur-md rounded-xl shadow-lg border border-black/5 animate-in fade-in slide-in-from-top-2">
                        <h4 className="font-semibold text-sm text-gray-900">Selected Location</h4>
                        <p className="text-sm text-gray-600 truncate">{locationName || "Custom Pin"}</p>
                    </div>
                )}
            </div>

            {/* Bottom-Right Floating Confirm Button */}
            <div className="absolute bottom-6 right-6 z-[1000]">
                <Button
                    size="lg"
                    onClick={() => {
                        if (position) onConfirm({ name: locationName || "Selected Location", lat: position.lat, lng: position.lng });
                    }}
                    disabled={!position}
                    className="shadow-2xl rounded-full px-8 h-14 text-lg font-semibold transition-all hover:scale-105 hover:shadow-primary/25"
                >
                    Next Page
                </Button>
            </div>
        </div>
    );
}
