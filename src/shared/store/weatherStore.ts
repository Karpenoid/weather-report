import { create } from 'zustand';
import {WeatherCurrent, WeatherForecast} from "@/shared/types/weather";

interface WeatherState {
    current: WeatherCurrent | null;
    forecast: WeatherForecast | null;
    loading: boolean;
    error: string | null;
    searchQuery: string;
    setWeatherData: (current: WeatherCurrent, forecast: WeatherForecast) => void;
    setLoading: (status: boolean) => void;
    setError: (error: string | null) => void;
    setSearchQuery: (query: string) => void;
}

export const useWeatherStore = create<WeatherState>((set) => ({
    current: null,
    forecast: null,
    loading: true,
    error: null,
    searchQuery: '',
    setWeatherData: (current, forecast) => set({ current, forecast, loading: false, error: null }),
    setLoading: (loading) => set({ loading }),
    setError: (error) => set({ error, loading: false }),
    setSearchQuery: (searchQuery) => set({ searchQuery }),
}));