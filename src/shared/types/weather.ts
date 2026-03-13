export interface WeatherCurrent {
    name: string;
    main: {
        temp: number;
        feels_like: number;
        humidity: number;
    };
    weather: Array<{
        main: string;
        description: string;
        icon: string;
    }>;
    wind: {
        speed: number;
    };
}

export interface ForecastItem {
    dt: number;
    dt_txt: string;
    main: {
        temp: number;
        humidity: number;
    };
    weather: Array<{
        main: string;
        icon: string;
    }>;
    wind: {
        speed: number;
    };
}

export interface WeatherForecast {
    list: ForecastItem[];
}

export interface GeoCity {
    name: string;
    lat: number;
    lon: number;
    country: string;
    state?: string;
}