import type { Landmark, LocationContext, LocationContextParsed } from "@/types";
import { useQuery } from "@tanstack/react-query";

// ─── Kenya Landmarks Database ─────────────────────────────────────────────────
// Hardcoded for reliability; backend canister will override when available.

const KENYA_LANDMARKS: Omit<Landmark, "distanceKm">[] = [
  {
    name: "Mount Kenya",
    type: "mountain",
    lat: -0.1521,
    lon: 37.3084,
    elevationM: 5199,
  },
  {
    name: "Mount Kilimanjaro",
    type: "mountain",
    lat: -3.0674,
    lon: 37.3556,
    elevationM: 5895,
  },
  {
    name: "Mount Elgon",
    type: "mountain",
    lat: 1.1358,
    lon: 34.5588,
    elevationM: 4321,
  },
  {
    name: "Aberdare Range",
    type: "mountain",
    lat: -0.4,
    lon: 36.7,
    elevationM: 4001,
  },
  {
    name: "Ol Doinyo Lengai",
    type: "mountain",
    lat: -2.7636,
    lon: 35.9019,
    elevationM: 2878,
  },
  { name: "Lake Victoria", type: "lake", lat: -1.0, lon: 33.0 },
  { name: "Lake Turkana", type: "lake", lat: 3.5, lon: 36.0 },
  { name: "Lake Nakuru", type: "lake", lat: -0.3633, lon: 36.084 },
  { name: "Nairobi", type: "city", lat: -1.286389, lon: 36.817223 },
  { name: "Mombasa", type: "city", lat: -4.0435, lon: 39.6682 },
  { name: "Kisumu", type: "city", lat: -0.0917, lon: 34.768 },
  { name: "JKIA Airport", type: "airport", lat: -1.3192, lon: 36.9275 },
  {
    name: "Moi International Airport",
    type: "airport",
    lat: -4.0348,
    lon: 39.5942,
  },
  { name: "Maasai Mara", type: "landmark", lat: -1.5, lon: 35.1667 },
  { name: "Amboseli", type: "landmark", lat: -2.6527, lon: 37.2606 },
  { name: "Tsavo East", type: "landmark", lat: -2.5, lon: 38.5 },
];

function haversineKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function buildLocalContext(lat: number, lon: number): LocationContext {
  const withDistance = KENYA_LANDMARKS.map((lm) => ({
    ...lm,
    distanceKm: Math.round(haversineKm(lat, lon, lm.lat, lm.lon) * 10) / 10,
  }));
  return {
    coords: { lat, lon },
    landmarksJson: JSON.stringify(withDistance),
  };
}

export function parseLocationContext(
  ctx: LocationContext,
): LocationContextParsed {
  try {
    const landmarks = JSON.parse(ctx.landmarksJson) as Landmark[];
    return {
      coords: ctx.coords,
      landmarks: landmarks.sort((a, b) => a.distanceKm - b.distanceKm),
    };
  } catch {
    return { coords: ctx.coords, landmarks: [] };
  }
}

export function useLocationContext(lat: number | null, lon: number | null) {
  const enabled = lat !== null && lon !== null;

  const query = useQuery<LocationContext>({
    queryKey: [
      "locationContext",
      Math.round((lat ?? 0) * 100),
      Math.round((lon ?? 0) * 100),
    ],
    queryFn: () => buildLocalContext(lat!, lon!),
    enabled,
    staleTime: 60_000,
    refetchInterval: 60_000,
  });

  const parsed = query.data ? parseLocationContext(query.data) : null;
  const nearbyMountains =
    parsed?.landmarks.filter((l) => l.type === "mountain").slice(0, 5) ?? [];
  const nearbyAirports =
    parsed?.landmarks.filter((l) => l.type === "airport").slice(0, 3) ?? [];
  const closestCity = parsed?.landmarks.find((l) => l.type === "city") ?? null;

  return {
    data: query.data ?? null,
    parsed,
    nearbyMountains,
    nearbyAirports,
    closestCity,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error as Error | null,
  };
}
