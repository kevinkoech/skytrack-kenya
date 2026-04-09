import { ErrorState } from "@/components/ErrorState";
import { InlineLoader, SkeletonBlock } from "@/components/LoadingState";
import { cn } from "@/lib/utils";
import type { WeatherParsed } from "@/types";
import { Droplets, Eye, Gauge, Thermometer, Wind } from "lucide-react";

interface WeatherCardProps {
  parsed: WeatherParsed | null;
  isLoading: boolean;
  isError: boolean;
  lastUpdated: number | null;
  className?: string;
}

interface MetricRowProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  accent?: boolean;
}

function MetricRow({ icon, label, value, accent }: MetricRowProps) {
  return (
    <div className="flex items-center justify-between gap-2 py-1.5 border-b border-border/40 last:border-0">
      <div className="flex items-center gap-2 text-muted-foreground">
        <span className="shrink-0">{icon}</span>
        <span className="font-mono text-[11px] uppercase tracking-widest">
          {label}
        </span>
      </div>
      <span
        className={cn(
          "font-mono text-sm font-semibold tabular-nums",
          accent ? "text-elevation" : "text-foreground",
        )}
      >
        {value}
      </span>
    </div>
  );
}

function windDirection(deg: number): string {
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return dirs[Math.round(deg / 45) % 8];
}

export function WeatherCard({
  parsed,
  isLoading,
  isError,
  lastUpdated,
  className,
}: WeatherCardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-card shadow-instrument flex flex-col",
        className,
      )}
      data-ocid="weather-card"
    >
      {/* Panel header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-border/60 scanline">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          WX · Weather
        </span>
        {isLoading && <InlineLoader />}
        {lastUpdated && !isLoading && (
          <span className="font-mono text-[10px] text-muted-foreground/60 tabular-nums">
            {new Date(lastUpdated).toLocaleTimeString("en-KE", {
              timeZone: "Africa/Nairobi",
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
              hour12: false,
            })}
          </span>
        )}
      </div>

      <div className="flex-1 p-3 space-y-1">
        {isError && (
          <ErrorState variant="inline" message="Weather data unavailable" />
        )}

        {/* Big temperature display */}
        {(parsed || isLoading) && (
          <div className="flex items-start justify-between gap-3 pb-2 mb-1">
            <div className="min-w-0">
              {isLoading ? (
                <SkeletonBlock className="h-12 w-24" />
              ) : (
                <>
                  <div className="flex items-baseline gap-1">
                    <span className="font-display text-5xl font-bold text-elevation leading-none tabular-nums">
                      {parsed!.tempC.toFixed(1)}
                    </span>
                    <span className="font-display text-2xl text-elevation/70">
                      °C
                    </span>
                  </div>
                  <p className="font-mono text-[11px] text-muted-foreground mt-1 uppercase tracking-widest">
                    Feels {parsed!.feelsLikeC.toFixed(1)}°C
                  </p>
                </>
              )}
            </div>
            {parsed && !isLoading && (
              <div className="flex flex-col items-end gap-1">
                <span className="text-3xl" aria-label={parsed.description}>
                  {parsed.icon}
                </span>
                <span className="font-mono text-[10px] text-muted-foreground text-right max-w-[90px] leading-tight">
                  {parsed.description}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Metrics grid */}
        {isLoading ? (
          <div className="space-y-2">
            {(["h1", "h2", "h3", "h4"] as const).map((k) => (
              <SkeletonBlock key={k} className="h-6 w-full" />
            ))}
          </div>
        ) : parsed ? (
          <div>
            <MetricRow
              icon={<Droplets className="h-3.5 w-3.5" />}
              label="Humidity"
              value={`${parsed.humidity}%`}
            />
            <MetricRow
              icon={<Gauge className="h-3.5 w-3.5" />}
              label="Pressure"
              value={`${parsed.pressureHpa.toFixed(1)} hPa`}
            />
            <MetricRow
              icon={<Wind className="h-3.5 w-3.5" />}
              label="Wind"
              value={`${parsed.windSpeedKmh.toFixed(0)} km/h ${windDirection(parsed.windDeg)}`}
            />
            <MetricRow
              icon={<Eye className="h-3.5 w-3.5" />}
              label="Visibility"
              value={`${parsed.visibilityKm.toFixed(1)} km`}
            />
            <MetricRow
              icon={<Thermometer className="h-3.5 w-3.5" />}
              label="Dew Point"
              value={`${parsed.dewPointC.toFixed(1)}°C`}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
