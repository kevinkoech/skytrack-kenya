import { AircraftPanel } from "@/components/AircraftPanel";
import { AltitudeDisplay } from "@/components/AltitudeDisplay";
import { ErrorState } from "@/components/ErrorState";
import { Layout } from "@/components/Layout";
import { LoadingState } from "@/components/LoadingState";
import { LocationCard } from "@/components/LocationCard";
import { MountainPanel } from "@/components/MountainPanel";
import { WeatherCard } from "@/components/WeatherCard";
import { useAircraft } from "@/hooks/use-aircraft";
import { useGeolocation } from "@/hooks/use-geolocation";
import { useLocationContext } from "@/hooks/use-location-context";
import { useWeather } from "@/hooks/use-weather";
import { cn } from "@/lib/utils";
import { AlertTriangle, RefreshCw, Thermometer } from "lucide-react";
import { Suspense, lazy, useEffect, useState } from "react";

const MapView = lazy(() =>
  import("@/components/MapView").then((m) => ({ default: m.MapView })),
);

// Default to Nairobi, Kenya
const DEFAULT_LAT = -1.2921;
const DEFAULT_LON = 36.8219;

function RefreshIndicator({
  lastUpdated,
  intervalMs,
}: {
  lastUpdated: number | null;
  intervalMs: number;
}) {
  const [countdown, setCountdown] = useState<number>(intervalMs / 1000);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      if (lastUpdated === null) return;
      const elapsed = (Date.now() - lastUpdated) / 1000;
      const remaining = Math.max(0, intervalMs / 1000 - elapsed);
      setCountdown(Math.ceil(remaining));
      setIsRefreshing(remaining < 1);
    }, 500);
    return () => clearInterval(id);
  }, [lastUpdated, intervalMs]);

  return (
    <div
      className="flex items-center gap-2 px-2 py-1 rounded border border-border/50 bg-background/50"
      data-ocid="refresh-indicator"
    >
      <RefreshCw
        className={cn(
          "h-3 w-3 text-muted-foreground",
          isRefreshing && "animate-spin",
        )}
        aria-hidden="true"
      />
      <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
        {lastUpdated ? `Refresh in ${countdown}s` : "Awaiting data…"}
      </span>
    </div>
  );
}

function WarningsPanel({
  lat,
  lon,
}: {
  lat: number;
  lon: number;
}) {
  const { aircraft } = useAircraft(lat, lon);
  const { parsed: weather } = useWeather(lat, lon);
  const lowAltAircraft = aircraft.filter(
    (a) => a.altitudeM !== null && a.altitudeM < 3000,
  );

  const warnings: { level: "warn" | "info"; msg: string }[] = [];

  if (lowAltAircraft.length > 0) {
    warnings.push({
      level: "warn",
      msg: `${lowAltAircraft.length} aircraft below 3,000 m nearby`,
    });
  }
  if (weather && weather.windSpeedKmh > 40) {
    warnings.push({
      level: "warn",
      msg: `High winds: ${Math.round(weather.windSpeedKmh)} km/h`,
    });
  }
  if (weather && weather.visibilityKm < 5) {
    warnings.push({
      level: "warn",
      msg: `Reduced visibility: ${weather.visibilityKm.toFixed(1)} km`,
    });
  }
  if (warnings.length === 0) {
    warnings.push({ level: "info", msg: "No active weather warnings" });
  }

  return (
    <div
      className="rounded-lg border border-border bg-card shadow-instrument p-3"
      data-ocid="warnings-panel"
    >
      <div className="flex items-center gap-1.5 mb-2.5">
        <AlertTriangle
          className="h-3.5 w-3.5 text-destructive"
          aria-hidden="true"
        />
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          Warnings
        </span>
      </div>
      <div className="space-y-1.5">
        {warnings.map(({ level, msg }) => (
          <div
            key={`w-${msg.slice(0, 20)}`}
            className={cn(
              "flex items-start gap-2 rounded px-2.5 py-2",
              level === "warn"
                ? "bg-destructive/10 border border-destructive/20"
                : "bg-muted/30 border border-border/50",
            )}
          >
            <span
              className={cn(
                "mt-1 h-1.5 w-1.5 shrink-0 rounded-full",
                level === "warn" ? "bg-destructive" : "bg-muted-foreground",
              )}
            />
            <span
              className={cn(
                "font-mono text-xs",
                level === "warn"
                  ? "text-destructive/90"
                  : "text-muted-foreground",
              )}
            >
              {msg}
            </span>
          </div>
        ))}
      </div>
      {weather && (
        <div className="mt-3 pt-2.5 border-t border-border/50 flex items-center gap-2">
          <Thermometer
            className="h-3 w-3 text-muted-foreground shrink-0"
            aria-hidden="true"
          />
          <span className="font-mono text-[10px] text-muted-foreground">
            Dew point
          </span>
          <span className="font-mono text-xs text-foreground ml-auto tabular-nums">
            {Math.round(weather.dewPointC)}°C
          </span>
        </div>
      )}
    </div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────

export default function Dashboard() {
  const geo = useGeolocation();

  const lat = geo.position?.lat ?? DEFAULT_LAT;
  const lon = geo.position?.lon ?? DEFAULT_LON;
  const altitudeM = geo.position?.altitude ?? null;

  const weather = useWeather(lat, lon);
  const aircraft = useAircraft(lat, lon, 250);
  const locationCtx = useLocationContext(lat, lon);

  const landmarks = locationCtx.parsed?.landmarks ?? [];
  const mountains = locationCtx.nearbyMountains;

  const gpsActive = geo.position !== null && !geo.error;
  const adsbActive =
    aircraft.count > 0 || (aircraft.lastUpdated !== null && !aircraft.isError);
  const wxActive = weather.parsed !== null && !weather.isError;

  return (
    <Layout gpsActive={gpsActive} adsbActive={adsbActive} wxActive={wxActive}>
      <div className="flex flex-col gap-0" data-ocid="dashboard">
        {/* Sub-header: status bar */}
        <div className="flex items-center justify-between gap-3 px-4 py-1.5 border-b border-border/40 bg-muted/20 flex-wrap">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-1.5">
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  geo.isLoading
                    ? "bg-muted-foreground/40"
                    : geo.error
                      ? "bg-destructive"
                      : "bg-chart-3 pulse-dot",
                )}
              />
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {geo.isLoading
                  ? "Acquiring GPS…"
                  : geo.error
                    ? "GPS Error"
                    : `${lat.toFixed(4)}°, ${lon.toFixed(4)}°`}
              </span>
            </div>
            {aircraft.count > 0 && (
              <>
                <span className="text-border/60 hidden sm:inline">·</span>
                <span className="font-mono text-[10px] text-aircraft uppercase tracking-widest hidden sm:inline">
                  {aircraft.count} aircraft tracked
                </span>
              </>
            )}
          </div>
          <RefreshIndicator
            lastUpdated={weather.lastUpdated}
            intervalMs={30_000}
          />
        </div>

        {/* GPS Error banner */}
        {geo.error && !geo.isLoading && (
          <ErrorState
            variant="banner"
            title="GPS Unavailable"
            message={`${geo.error} Showing default Nairobi position.`}
            className="mx-4 mt-3"
          />
        )}

        {/* Full loading state while acquiring initial GPS */}
        {geo.isLoading && !geo.position && (
          <LoadingState
            variant="radar"
            message="Acquiring GPS position…"
            className="h-[40vh]"
          />
        )}

        {/* Dashboard grid — shown once we have any coordinate */}
        {(!geo.isLoading || geo.position) && (
          <div className="p-3 md:p-4 space-y-3 md:space-y-4">
            {/* Row 1: Weather + Location + Altitude */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <WeatherCard
                parsed={weather.parsed}
                isLoading={weather.isLoading}
                isError={weather.isError}
                lastUpdated={weather.lastUpdated}
              />
              <LocationCard
                position={geo.position}
                isLoading={geo.isLoading}
                error={geo.error}
              />
              <AltitudeDisplay
                altitudeM={altitudeM}
                isLoading={geo.isLoading && !geo.position}
              />
            </div>

            {/* Row 2: Map — full width */}
            <Suspense
              fallback={
                <div
                  className="rounded-lg border border-border bg-card flex items-center justify-center"
                  style={{ height: "440px" }}
                >
                  <LoadingState variant="radar" message="Loading map…" />
                </div>
              }
            >
              <MapView
                lat={lat}
                lon={lon}
                aircraft={aircraft.aircraft}
                landmarks={landmarks}
              />
            </Suspense>

            {/* Row 3: Aircraft + Mountains + Warnings */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
              <div className="lg:col-span-2">
                <AircraftPanel
                  aircraft={aircraft.aircraft}
                  count={aircraft.count}
                  isLoading={aircraft.isLoading}
                  isError={aircraft.isError}
                  lastUpdated={aircraft.lastUpdated}
                />
              </div>
              <div className="space-y-3">
                <MountainPanel
                  mountains={mountains}
                  isLoading={locationCtx.isLoading}
                />
                <WarningsPanel lat={lat} lon={lon} />
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
