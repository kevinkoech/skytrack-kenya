// ─── Geolocation ──────────────────────────────────────────────────────────────

export interface GeoPosition {
  lat: number;
  lon: number;
  altitude: number | null; // metres above sea level
  accuracy: number; // metres
  heading: number | null; // degrees 0–360, null if not moving
  speed: number | null; // m/s, null if not moving
  timestamp: number;
}

// ─── Weather ──────────────────────────────────────────────────────────────────

export interface WeatherParsed {
  tempC: number;
  humidity: number; // percent
  pressureHpa: number;
  windSpeedKmh: number;
  windDeg: number;
  description: string;
  icon: string;
  feelsLikeC: number;
  visibilityKm: number;
  dewPointC: number;
}

export interface WeatherData {
  rawJson: string;
  coords: { lat: number; lon: number };
  fetchedAt: number;
}

// ─── Aircraft ─────────────────────────────────────────────────────────────────

export interface Aircraft {
  icao24: string;
  callsign: string;
  originCountry: string;
  lon: number | null;
  lat: number | null;
  altitudeM: number | null; // metres
  groundSpeedKmh: number | null;
  trackDeg: number | null; // heading degrees
  verticalRateMs: number | null;
  onGround: boolean;
  distanceKm: number | null;
}

export interface AircraftData {
  rawJson: string;
  coords: { lat: number; lon: number };
  radiusKm: number;
  fetchedAt: number;
}

// ─── Location Context ─────────────────────────────────────────────────────────

export interface Landmark {
  name: string;
  type: "mountain" | "lake" | "city" | "landmark" | "airport";
  lat: number;
  lon: number;
  elevationM?: number;
  distanceKm: number;
}

export interface LocationContext {
  coords: { lat: number; lon: number };
  landmarksJson: string;
}

export interface LocationContextParsed {
  coords: { lat: number; lon: number };
  landmarks: Landmark[];
}

// ─── UI Helpers ───────────────────────────────────────────────────────────────

export type DataStatus = "idle" | "loading" | "success" | "error";
