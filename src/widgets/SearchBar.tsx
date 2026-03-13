'use client';

import { useState, useRef } from 'react';
import { useWeatherStore } from '@/shared/store/weatherStore';
import {Search, MapPin, Loader2, AlertCircle} from 'lucide-react';
import { GeoCity } from "@/shared/types/weather";
import {cn} from "@/shared/lib/utils";
import {useCitySearch, useDebounce, useWeather } from '@/shared/hooks';
import { Input } from '@/shared/ui';


export const SearchBar = () => {
    const [localQuery, setLocalQuery] = useState('');
    const [isOpen, setIsOpen] = useState(false);

    const debouncedQuery = useDebounce(localQuery, 300);
    const { fetchWeather } = useWeather();
    const { setSearchQuery } = useWeatherStore();

    const { suggestions, isLoading, isError, clearSuggestions } = useCitySearch(debouncedQuery);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const handleSelectCity = (city: GeoCity) => {
        setIsOpen(false);
        clearSuggestions();
        setLocalQuery('');
        setSearchQuery(city.name);
        fetchWeather({ lat: city.lat, lon: city.lon });
    };

    return (
        <div className="relative w-full max-w-md" ref={dropdownRef}>
            {isLoading ? (
                <Loader2 className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4 animate-spin" />
            ) : (
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
            )}

            <Input
                type="text"
                placeholder="Search another city..."
                className={cn(
                    "pl-10 transition-colors",
                    isError && "border-red-500 focus-visible:ring-red-500"
                )}
                value={localQuery}
                onChange={(e) => {
                    setLocalQuery(e.target.value);
                    setIsOpen(true);
                }}
                onFocus={() => {
                    if (suggestions.length > 0) setIsOpen(true);
                }}
            />

            {isOpen && (suggestions.length > 0 || isError) && (
                <div className="absolute top-full mt-2 w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-lg overflow-hidden z-50">
                    {suggestions.length > 0 && (
                        <ul className="flex flex-col">
                            {suggestions.map((city, index) => (
                                <li
                                    key={`${city.lat}-${city.lon}-${index}`}
                                    onClick={() => handleSelectCity(city)}
                                    className="flex items-center gap-3 px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors text-sm"
                                >
                                    <MapPin className="w-4 h-4 text-muted-foreground shrink-0" />
                                    <div className="flex flex-col text-left">
                                        <span className="font-medium">{city.name}</span>
                                        <span className="text-xs text-muted-foreground">
                                            {city.state ? `${city.state}, ` : ''}{city.country}
                                        </span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}

                    {isError && !isLoading && (
                        <div className="flex items-center gap-3 px-4 py-4 text-red-500 bg-red-50/50 dark:bg-red-950/20">
                            <AlertCircle className="w-5 h-5 shrink-0" />
                            <span className="text-sm font-medium">No city found. Please try another name.</span>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};