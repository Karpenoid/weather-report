import { useEffect, useCallback } from 'react';
import axios from 'axios';
import { useWeatherStore } from '@/shared/store/weatherStore';

const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY; // Додай у .env.local
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const useWeather = () => {
    const { setWeatherData, setLoading, setError, searchQuery } = useWeatherStore();

    const fetchWeather = useCallback(async (query: string | { lat: number; lon: number }) => {
        setLoading(true);
        try {
            const params = typeof query === 'string' ? { q: query } : { lat: query.lat, lon: query.lon };
            const baseParams = { ...params, appid: API_KEY, units: 'metric' };
            const [currentRes, forecastRes] = await Promise.all([
                axios.get(`${BASE_URL}/weather`, { params: baseParams }),
                axios.get(`${BASE_URL}/forecast`, { params: baseParams }),
            ]);
            setWeatherData(currentRes.data, forecastRes.data);

        } catch (err) { setError('Failed to find the location'); }
    }, [setWeatherData, setLoading, setError]);

    useEffect(() => {
        if (!searchQuery) {
            if ('geolocation' in navigator) {
                navigator.geolocation.getCurrentPosition(
                    (pos) => fetchWeather({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
                    () => fetchWeather('Kyiv')
                );
            } else { fetchWeather('Cherkasy'); }
        }
    }, [fetchWeather, searchQuery]);

    return { fetchWeather };
};