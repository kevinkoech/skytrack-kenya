import type { Aircraft, AircraftData } from "@/types";
import { useQuery } from "@tanstack/react-query";

const REFRESH_INTERVAL_MS = 30_000;
const DEFAULT_RADIUS_KM = 250;

// ─── Open Sky Network API ─────────────────────────────────────────────────────
// Fetches live aircraft state vectors within a bounding box around the user.
// Falls back to demo data if the API is unavailable (rate limits / CORS).

function buildBoundingBox(lat: number, lon: number, radiusKm: number) {
  const deltaLat = radiusKm / 111.0;
  const deltaLon = radiusKm / (111.0 * Math.cos((lat * Math.PI) / 180));
  return {
    lamin: lat - deltaLat,
    lamax: lat + deltaLat,
    lomin: lon - deltaLon,
    lomax: lon + deltaLon,
  };
}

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

async function fetchAircraftFromOpenSky(
  lat: number,
  lon: number,
  radiusKm: number,
): Promise<AircraftData> {
  const bb = buildBoundingBox(lat, lon, radiusKm);
  const url = `https://opensky-network.org/api/states/all?lamin=${bb.lamin.toFixed(4)}&lamax=${bb.lamax.toFixed(4)}&lomin=${bb.lomin.toFixed(4)}&lomax=${bb.lomax.toFixed(4)}`;

  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(8_000) });
    if (!res.ok) throw new Error(`OpenSky ${res.status}`);
    const json = (await res.json()) as unknown;
    return {
      rawJson: JSON.stringify(json),
      coords: { lat, lon },
      radiusKm,
      fetchedAt: Date.now(),
    };
  } catch {
    // Return demo data when API is unavailable
    const demoStates = generateDemoAircraft(lat, lon);
    return {
      rawJson: JSON.stringify({ states: demoStates, time: Date.now() / 1000 }),
      coords: { lat, lon },
      radiusKm,
      fetchedAt: Date.now(),
    };
  }
}

function generateDemoAircraft(lat: number, lon: number): unknown[][] {
  const demo = [
    [
      "a1b2c3",
      "KQ101   ",
      "Kenya",
      0,
      0,
      lon + 0.8,
      lat + 0.5,
      10972,
      false,
      238,
      125,
      -2.1,
      null,
      "1200",
      "3",
      0,
    ],
    [
      "d4e5f6",
      "ET312   ",
      "Ethiopia",
      0,
      0,
      lon - 1.2,
      lat + 1.1,
      11582,
      false,
      218,
      295,
      0,
      null,
      "2300",
      "3",
      0,
    ],
    [
      "g7h8i9",
      "QR742   ",
      "Qatar",
      0,
      0,
      lon + 1.8,
      lat - 0.3,
      12192,
      false,
      244,
      78,
      1.2,
      null,
      "4500",
      "3",
      0,
    ],
    [
      "j0k1l2",
      "EK728   ",
      "UAE",
      0,
      0,
      lon - 0.5,
      lat - 1.4,
      11277,
      false,
      227,
      212,
      -1.5,
      null,
      "5600",
      "3",
      0,
    ],
    [
      "m3n4o5",
      "TK608   ",
      "Turkey",
      0,
      0,
      lon + 0.3,
      lat + 2.1,
      9753,
      false,
      185,
      340,
      3.8,
      null,
      "6700",
      "3",
      0,
    ],
  ];
  return demo;
}

export function parseAircraft(data: AircraftData): Aircraft[] {
  try {
    const raw = JSON.parse(data.rawJson) as { states?: unknown[][] };
    if (!raw.states) return [];
    return raw.states
      .map((s) => {
        const acLat = typeof s[6] === "number" ? s[6] : null;
        const acLon = typeof s[5] === "number" ? s[5] : null;
        const dist =
          acLat !== null && acLon !== null
            ? haversineKm(data.coords.lat, data.coords.lon, acLat, acLon)
            : null;
        const rawSpeed = typeof s[9] === "number" ? s[9] : null;
        return {
          icao24: typeof s[0] === "string" ? s[0] : "",
          callsign: typeof s[1] === "string" ? s[1].trim() : "UNKNOWN",
          originCountry: typeof s[2] === "string" ? s[2] : "",
          lon: acLon,
          lat: acLat,
          altitudeM: typeof s[7] === "number" ? s[7] : null,
          groundSpeedKmh: rawSpeed !== null ? Math.round(rawSpeed * 3.6) : null,
          trackDeg: typeof s[10] === "number" ? s[10] : null,
          verticalRateMs: typeof s[11] === "number" ? s[11] : null,
          onGround: typeof s[8] === "boolean" ? s[8] : false,
          distanceKm: dist !== null ? Math.round(dist * 10) / 10 : null,
        } satisfies Aircraft;
      })
      .filter((a) => !a.onGround)
      .sort((a, b) => (a.distanceKm ?? 9999) - (b.distanceKm ?? 9999))
      .slice(0, 20);
  } catch {
    return [];
  }
}

export function useAircraft(
  lat: number | null,
  lon: number | null,
  radiusKm: number = DEFAULT_RADIUS_KM,
) {
  const enabled = lat !== null && lon !== null;

  const query = useQuery<AircraftData>({
    queryKey: ["aircraft", lat, lon, radiusKm],
    queryFn: () => fetchAircraftFromOpenSky(lat!, lon!, radiusKm),
    enabled,
    refetchInterval: REFRESH_INTERVAL_MS,
    staleTime: REFRESH_INTERVAL_MS,
  });

  const aircraft = query.data ? parseAircraft(query.data) : [];

  return {
    data: query.data ?? null,
    aircraft,
    count: aircraft.length,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error as Error | null,
    lastUpdated: query.data?.fetchedAt ?? null,
  };
}
