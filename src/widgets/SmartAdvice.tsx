'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useWeatherStore } from '@/shared/store/weatherStore';
import { Umbrella, Sun, ThermometerSnowflake, ShieldCheck } from 'lucide-react';
import {Card, CardContent, CardHeader, CardTitle, Skeleton } from '@/shared/ui';


export const SmartAdvice = () => {

    const { current, loading } = useWeatherStore();
    const container = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        if (current && !loading) {
            gsap.fromTo(
                container.current,
                { y: -100, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    ease: "back.out(1.2)",
                    clearProps: "all"
                }
            );
        }
    }, { scope: container, dependencies: [current, loading] });

    if (loading) return <Skeleton className="h-[150px] w-full rounded-xl" />;
    if (!current) return null;

    const temp = current.main.temp;
    const condition = current.weather[0].main.toLowerCase();

    const getAdvice = () => {
        if (condition.includes('rain')) return { text: "It's raining. A trench coat and an umbrella are the perfect choice.", icon: <Umbrella className="w-6 h-6 text-blue-500" /> };
        if (temp < 5) return { text: "It's freezing! Put on a warm down jacket and gloves.", icon: <ThermometerSnowflake className="w-6 h-6 text-cyan-500" /> };
        if (temp > 20) return { text: "Warm and comfortable. A light T-shirt is the best choice.", icon: <Sun className="w-6 h-6 text-yellow-500" /> };
        return { text: "Mild weather. A light jacket or hoodie would be a good idea.", icon: <ShieldCheck className="w-6 h-6 text-green-500" /> };
    };

    const advice = getAdvice();

    return (
        <div ref={container}>
            <Card className="bg-primary/5 border-primary/20 backdrop-blur-sm">
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2">{advice.icon} Smart Advice</CardTitle>
                </CardHeader>
                <CardContent><p className="text-sm font-medium">{advice.text}</p></CardContent>
            </Card>
        </div>
    );
};