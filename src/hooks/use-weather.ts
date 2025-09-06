import { useQuery } from "@tanstack/react-query";
import { weatherAPI } from "@/api/weather";
import type { Coordinates } from "@/api/types";

export const WEATHER_KEYS = {
  weather: (coords: Coordinates) => ["weather", coords] as const,
  forecast: (coords: Coordinates) => ["forecast", coords] as const,
  location: (coords: Coordinates) => ["location", coords] as const,
  search: (query: string) => ["location-search", query] as const,
} as const;

export function useWeatherQuery(coordinates: Coordinates | null) {
  return useQuery({
    queryKey: WEATHER_KEYS.weather(coordinates ?? { lat: 0, lon: 0 }),
    queryFn: async () => {
      if (!coordinates) return null;
      try {
        return await weatherAPI.getCurrentWeather(coordinates);
      } catch (err: any) {
        throw new Error(err.message || "Unable to fetch current weather.");
      }
    },
    enabled: !!coordinates,
  });
}

export function useForecastQuery(coordinates: Coordinates | null) {
  return useQuery({
    queryKey: WEATHER_KEYS.forecast(coordinates ?? { lat: 0, lon: 0 }),
    queryFn: async () => {
      if (!coordinates) return null;
      try {
        return await weatherAPI.getForecast(coordinates);
      } catch (err: any) {
        throw new Error(err.message || "Unable to fetch forecast data.");
      }
    },
    enabled: !!coordinates,
  });
}

export function useReverseGeocodeQuery(coordinates: Coordinates | null) {
  return useQuery({
    queryKey: WEATHER_KEYS.location(coordinates ?? { lat: 0, lon: 0 }),
    queryFn: async () => {
      if (!coordinates) return null;
      try {
        return await weatherAPI.reverseGeocode(coordinates);
      } catch (err: any) {
        throw new Error(err.message || "Unable to fetch location data.");
      }
    },
    enabled: !!coordinates,
  });
}

export function useLocationSearch(query: string) {
  return useQuery({
    queryKey: WEATHER_KEYS.search(query),
    queryFn: async () => {
      try {
        return await weatherAPI.searchLocations(query);
      } catch (err: any) {
        throw new Error(err.message || "Unable to search locations.");
      }
    },
    enabled: query.length >= 3,
  });
}
