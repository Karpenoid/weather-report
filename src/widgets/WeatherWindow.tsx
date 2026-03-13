'use client';

import { useRef } from 'react';
import { useWeatherStore } from '@/shared/store/weatherStore';
import {Wind, Droplets } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import {Card, CardContent, CardHeader, CardTitle, Skeleton } from '@/shared/ui';

export const WeatherWindow = () => {
    const { current, loading } = useWeatherStore();
    const cardRef = useRef<HTMLDivElement>(null);
    const iconRef = useRef<HTMLImageElement>(null);

    useGSAP(() => {
        if (!current) return;

        const condition = current.weather[0].main.toLowerCase();
        gsap.killTweensOf(iconRef.current);

        if (condition === 'clear') {
            gsap.fromTo(iconRef.current,
                { rotation: 0 },
                { rotation: 360, duration: 25, repeat: -1, ease: "linear" }
            );
            gsap.fromTo(iconRef.current,
                { scale: 0.95, y: -2 },
                { scale: 1.05, y: 2, duration: 1.5, yoyo: true, repeat: -1, ease: "sine.inOut" }
            );
        } else if (condition.includes('rain') || condition.includes('drizzle')) {
            gsap.fromTo(iconRef.current,
                { y: -4 },
                { y: 4, duration: 1, yoyo: true, repeat: -1, ease: "power1.inOut" }
            );
        } else {
            gsap.fromTo(iconRef.current,
                { y: -3 },
                { y: 3, duration: 2, yoyo: true, repeat: -1, ease: "sine.inOut" }
            );
        }

        const getBgColor = () => {
            if (condition.includes('rain')) return 'rgba(59, 130, 246, 0.08)';
            if (condition === 'clear') return 'rgba(250, 204, 21, 0.08)';
            if (condition === 'snow') return 'rgba(165, 243, 252, 0.08)';
            return 'rgba(148, 163, 184, 0.08)';
        };

        gsap.to(cardRef.current, {
            backgroundColor: getBgColor(),
            duration: 1.5,
            ease: "power2.out"
        });

    }, { scope: cardRef, dependencies: [current] });

    if (loading) return <Skeleton className="h-[250px] w-full rounded-xl" />;
    if (!current) return null;

    return (
        <Card ref={cardRef} className="backdrop-blur-md border-primary/10 overflow-hidden transition-colors">
            <CardHeader>
                <CardTitle className="text-3xl font-bold">{current.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                    <div className="text-6xl font-black">{Math.round(current.main.temp)}°C</div>
                    <img
                        ref={iconRef}
                        src={`https://openweathermap.org/img/wn/${current.weather[0].icon}@2x.png`}
                        alt="icon"
                        className="w-24 h-24 drop-shadow-md"
                    />
                </div>
                <div>
                    <p className="text-muted-foreground capitalize text-lg">{current.weather[0].description}</p>
                    <p className="capitalize text-lg">Feels Like: {Math.round(current.main.feels_like)} °C</p>
                </div>
                <div className="flex gap-4 pt-4 border-t border-primary/10">
                    <div className="flex items-center gap-2"><Droplets className="w-4 h-4 text-blue-400" /> {current.main.humidity}%</div>
                    <div className="flex items-center gap-2"><Wind className="w-4 h-4 text-slate-400" /> {current.wind.speed} m/s</div>
                </div>
            </CardContent>
        </Card>
    );
};