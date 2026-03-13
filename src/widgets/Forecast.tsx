'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useWeatherStore } from '@/shared/store/weatherStore';
import {ForecastItem} from "@/shared/types/weather";
import {Droplets, Wind} from "lucide-react";
import {Card, Skeleton } from '@/shared/ui';

export const Forecast = () => {
    const { forecast, loading } = useWeatherStore();
    const container = useRef<HTMLDivElement>(null);

    const getBgColor = (condition: string) => {
        const cond = condition.toLowerCase();
        if (cond.includes('rain') || cond.includes('drizzle')) return 'rgba(59, 130, 246, 0.08)';
        if (cond === 'clear') return 'rgba(250, 204, 21, 0.08)';
        if (cond === 'snow') return 'rgba(165, 243, 252, 0.08)';
        return 'rgba(148, 163, 184, 0.08)';
    };

    useGSAP(() => {
        if (forecast && !loading) {
            gsap.killTweensOf(".forecast-item, .forecast-icon");
            gsap.fromTo(".forecast-item",
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    stagger: 0.1,
                    duration: 1,
                    ease: "back.out(1.2)",
                    clearProps: "y,opacity"
                }
            );
            const items = gsap.utils.toArray<HTMLElement>(".forecast-item");

            items.forEach((item) => {
                const icon = item.querySelector(".forecast-icon");
                if (!icon) return;

                item.addEventListener('mouseenter', () => {
                    gsap.to(item, { scale: 1.05, duration: 0.2, ease: "power1.out" });
                    gsap.to(icon, {
                        y: -5,
                        duration: 0.4,
                        yoyo: true,
                        repeat: -1,
                        ease: "sine.inOut"
                    });
                });

                item.addEventListener('mouseleave', () => {
                    gsap.to(item, { scale: 1, duration: 0.2, ease: "power1.in" });
                    gsap.killTweensOf(icon);
                    gsap.to(icon, { y: 0, duration: 0.3, ease: "power2.out" });
                });
            });
        }
    }, { scope: container, dependencies: [forecast, loading] });

    if (loading) return (
        <div className="flex gap-4 overflow-x-auto overflow-y-hidden pb-4 pt-2">
            {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-[120px] w-[100px] shrink-0 rounded-xl" />
            ))}
        </div>
    );
    if (!forecast) return null;

    const dailyForecast: ForecastItem[] = [];
    const seenDates = new Set<string>();
    const today = new Date().toISOString().split('T')[0];

    for (const item of forecast.list) {
        const date = item.dt_txt.split(' ')[0];
        if (date === today) continue;
        const isDayTime = item.dt_txt.includes("12:00:00") || item.dt_txt.includes("15:00:00");
        if (!seenDates.has(date) && isDayTime) {
            seenDates.add(date);
            dailyForecast.push(item);
        }
        if (dailyForecast.length === 5) break;
    }

    return (
        <div ref={container} className="flex gap-4 justify-between overflow-x-auto overflow-y-hidden pb-4 pt-2 p-1">
            {dailyForecast.map((day) => {
                const condition = day.weather[0].main;
                const bgColor = getBgColor(condition);

                return (
                    <Card
                        key={day.dt}
                        className="forecast-item flex flex-col items-center justify-center p-2 min-w-[100px] shrink-0 border-primary/10 overflow-hidden cursor-pointer backdrop-blur-sm"
                        style={{ backgroundColor: bgColor }}
                    >
                        <p className="text-sm text-muted-foreground uppercase font-medium">
                            {new Date(day.dt * 1000).toLocaleDateString('en-GB', { weekday: 'short' })}
                        </p>

                        <img
                            src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                            alt={condition}
                            className="forecast-icon w-12 h-12 drop-shadow-md"
                        />

                        <p className="font-bold text-lg">{Math.round(day.main.temp)}°C</p>
                        <div className="items-start">
                            <div className="flex items-center gap-2"><Droplets className="w-4 h-4 text-blue-400" /> {day.main.humidity}%</div>
                            <div className="flex items-center gap-2"><Wind className="w-4 h-4 text-slate-400" /> {day.wind.speed} m/s</div>
                        </div>
                    </Card>
                );
            })}
        </div>
    );
};