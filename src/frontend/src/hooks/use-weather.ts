import type { WeatherData, WeatherParsed } from "@/types";
import { useQuery } from "@tanstack/react-query";

const REFRESH_INTERVAL_MS = 30_000;

// ─── Offline / Mock fallback ──────────────────────────────────────────────────
// Until the backend canister exposes getWeather, we fetch Open-Meteo directly.
// This keeps the hook contract identical — callers get WeatherParsed regardless.

async function fetchWeatherFromOpenMeteo(
  lat: number,
  lon: number,
): Promise<WeatherData> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,surface_pressure,wind_speed_10m,wind_direction_10m,visibility,dew_point_2m&wind_speed_unit=kmh&timezone=Africa%2FNairobi`;

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Weather fetch failed: ${res.status}`);
  const json = (await res.json()) as Record<string, unknown>;
  return {
    rawJson: JSON.stringify(json),
    coords: { lat, lon },
    fetchedAt: Date.now(),
  };
}

function wmoDescription(code: number): string {
  if (code === 0) return "Clear sky";
  if (code <= 3) return "Partly cloudy";
  if (code <= 9) return "Foggy";
  if (code <= 19) return "Drizzle";
  if (code <= 29) return "Rain";
  if (code <= 39) return "Snow";
  if (code <= 49) return "Fog";
  if (code <= 59) return "Drizzle";
  if (code <= 69) return "Rain";
  if (code <= 79) return "Snow";
  if (code <= 84) return "Rain showers";
  if (code <= 94) return "Snow showers";
  return "Thunderstorm";
}

function wmoIcon(code: number): string {
  if (code === 0) return "☀️";
  if (code <= 3) return "⛅";
  if (code <= 9) return "🌫️";
  if (code <= 49) return "🌧️";
  if (code <= 69) return "🌨️";
  if (code <= 84) return "🌦️";
  return "⛈️";
}

export function parseWeather(data: WeatherData): WeatherParsed | null {
  try {
    const raw = JSON.parse(data.rawJson) as {
      current?: {
        temperature_2m?: number;
        relative_humidity_2m?: number;
        surface_pressure?: number;
        wind_speed_10m?: number;
        wind_direction_10m?: number;
        weather_code?: number;
        apparent_temperature?: number;
        visibility?: number;
        dew_point_2m?: number;
      };
    };
    const c = raw.current ?? {};
    const code = c.weather_code ?? 0;
    return {
      tempC: c.temperature_2m ?? 0,
      humidity: c.relative_humidity_2m ?? 0,
      pressureHpa: c.surface_pressure ?? 1013,
      windSpeedKmh: c.wind_speed_10m ?? 0,
      windDeg: c.wind_direction_10m ?? 0,
      description: wmoDescription(code),
      icon: wmoIcon(code),
      feelsLikeC: c.apparent_temperature ?? 0,
      visibilityKm: (c.visibility ?? 10_000) / 1_000,
      dewPointC: c.dew_point_2m ?? 0,
    };
  } catch {
    return null;
  }
}

export function useWeather(lat: number | null, lon: number | null) {
  const enabled = lat !== null && lon !== null;

  const query = useQuery<WeatherData>({
    queryKey: ["weather", lat, lon],
    queryFn: () => fetchWeatherFromOpenMeteo(lat!, lon!),
    enabled,
    refetchInterval: REFRESH_INTERVAL_MS,
    staleTime: REFRESH_INTERVAL_MS,
  });

  const parsed = query.data ? parseWeather(query.data) : null;

  return {
    data: query.data ?? null,
    parsed,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error as Error | null,
    lastUpdated: query.data?.fetchedAt ?? null,
  };
}
