import { useState, useEffect } from 'react';
import { GeoCity } from "@/shared/types/weather";

const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY;

export const useCitySearch = (query: string) => {
    const [suggestions, setSuggestions] = useState<GeoCity[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);

    useEffect(() => {
        if (query.trim().length <= 2) {
            setSuggestions([]);
            setIsError(false);
            setIsLoading(false);
            return;
        }

        const fetchCities = async () => {
            setIsLoading(true);
            setIsError(false);
            setSuggestions([]);
            try {
                const res = await fetch(
                    `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${API_KEY}`
                );
                if (res.ok) {
                    const data: GeoCity[] = await res.json();

                    if (data.length === 0) {
                        setIsError(true);
                        setSuggestions([]);
                        return;
                    }

                    const uniqueCities: GeoCity[] = [];
                    const seen = new Set<string>();

                    for (const city of data) {
                        const statePart = city.state ? `-${city.state}` : '';
                        const uniqueKey = `${city.name}${statePart}-${city.country}`;

                        if (!seen.has(uniqueKey)) {
                            seen.add(uniqueKey);
                            uniqueCities.push(city);
                        }
                        if (uniqueCities.length === 5) break;
                    }
                    setSuggestions(uniqueCities);
                    setIsError(false);
                }
            } catch (error) {
                console.error("Помилка пошуку міст:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchCities();
    }, [query]);

    const clearSuggestions = () => {
        setSuggestions([]);
        setIsError(false);
        setIsLoading(false);
    };

    return { suggestions, isLoading, isError, clearSuggestions };
};