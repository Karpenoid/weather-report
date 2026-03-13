'use client';

import { useWeatherStore } from "@/shared/store/weatherStore";
import { useWeather } from "@/shared/hooks";
import {Forecast, SearchBar, SmartAdvice, WeatherWindow } from "@/widgets";
import { ErrorBoundary } from "@/shared/ui";

export default function Home() {

  useWeather();
  const { error } = useWeatherStore();

  return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-4 md:p-8 transition-colors duration-500">
        <main className="max-w-4xl mx-auto space-y-8">
          <header className="flex flex-col md:flex-row justify-between items-center gap-4">
            <h1 className="text-2xl font-semibold tracking-tight antialiased">Weather Report</h1>
            <SearchBar />
          </header>

          {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 font-medium">
                {error}
              </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-6">
              <ErrorBoundary>
                <WeatherWindow />
              </ErrorBoundary>

              <ErrorBoundary>
                <Forecast />
              </ErrorBoundary>
            </div>
            <div className="space-y-6">
              <ErrorBoundary>
                <SmartAdvice />
              </ErrorBoundary>
            </div>
          </div>
        </main>
      </div>
  );
}
