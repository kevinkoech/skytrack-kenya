import { ErrorState } from "@/components/ErrorState";
import { InlineLoader, SkeletonBlock } from "@/components/LoadingState";
import { cn } from "@/lib/utils";
import type { Aircraft } from "@/types";
import { Plane, Radio } from "lucide-react";

interface AircraftPanelProps {
  aircraft: Aircraft[];
  count: number;
  isLoading: boolean;
  isError: boolean;
  lastUpdated: number | null;
  className?: string;
}

function compassDir(deg: number | null): string {
  if (deg === null) return "—";
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return dirs[Math.round(deg / 45) % 8];
}

function verticalRateIcon(rate: number | null): string {
  if (rate === null) return "→";
  if (rate > 0.5) return "↑";
  if (rate < -0.5) return "↓";
  return "→";
}

interface AircraftRowProps {
  aircraft: Aircraft;
  index: number;
}

function AircraftRow({ aircraft, index }: AircraftRowProps) {
  // Metric primary: altitude in metres, speed in km/h
  const altM =
    aircraft.altitudeM !== null ? Math.round(aircraft.altitudeM) : null;
  const altFt =
    aircraft.altitudeM !== null
      ? Math.round(aircraft.altitudeM * 3.28084)
      : null;
  const speedKmh =
    aircraft.groundSpeedKmh !== null
      ? Math.round(aircraft.groundSpeedKmh)
      : null;
  const speedKts =
    aircraft.groundSpeedKmh !== null
      ? Math.round(aircraft.groundSpeedKmh / 1.852)
      : null;

  return (
    <div
      className={cn(
        "grid gap-1 px-3 py-2.5 border-b border-border/30 last:border-0 hover:bg-muted/20 transition-colors cursor-default",
        "grid-cols-[20px_1fr_auto]",
      )}
      data-ocid={`aircraft-row-${index}`}
    >
      {/* Status dot + icao */}
      <div className="flex items-center pt-0.5">
        <span className="h-1.5 w-1.5 rounded-full bg-aircraft pulse-dot shrink-0" />
      </div>

      {/* Main info */}
      <div className="min-w-0">
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="font-mono text-sm font-bold text-aircraft tracking-wide leading-none">
            {aircraft.callsign || aircraft.icao24.toUpperCase()}
          </span>
          <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
            {aircraft.originCountry}
          </span>
        </div>
        <div className="flex items-center gap-2 mt-1 flex-wrap">
          <span className="font-mono text-[11px] text-foreground tabular-nums">
            {altM !== null ? `${altM.toLocaleString()} m` : "— m"}
            {altFt !== null && (
              <span className="text-muted-foreground/60 ml-1">
                ({altFt.toLocaleString()} ft)
              </span>
            )}
          </span>
          <span className="text-border/60">·</span>
          <span className="font-mono text-[11px] text-foreground tabular-nums">
            {speedKmh !== null ? `${speedKmh} km/h` : "— km/h"}
            {speedKts !== null && (
              <span className="text-muted-foreground/60 ml-1">
                ({speedKts} kts)
              </span>
            )}
          </span>
          <span className="text-border/60">·</span>
          <span className="font-mono text-[11px] text-muted-foreground">
            HDG{" "}
            {aircraft.trackDeg !== null
              ? `${Math.round(aircraft.trackDeg)}° ${compassDir(aircraft.trackDeg)}`
              : "—"}
          </span>
          <span className="font-mono text-[11px] text-muted-foreground">
            {verticalRateIcon(aircraft.verticalRateMs)}
          </span>
        </div>
      </div>

      {/* Distance */}
      <div className="flex flex-col items-end justify-center">
        {aircraft.distanceKm !== null ? (
          <>
            <span className="font-mono text-sm font-semibold text-foreground tabular-nums">
              {aircraft.distanceKm < 100
                ? aircraft.distanceKm.toFixed(1)
                : Math.round(aircraft.distanceKm)}
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">
              km
            </span>
          </>
        ) : (
          <span className="font-mono text-xs text-muted-foreground">—</span>
        )}
      </div>
    </div>
  );
}

export function AircraftPanel({
  aircraft,
  count,
  isLoading,
  isError,
  lastUpdated,
  className,
}: AircraftPanelProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-card shadow-instrument flex flex-col overflow-hidden",
        className,
      )}
      data-ocid="aircraft-panel"
    >
      {/* Panel header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-border/60 scanline shrink-0">
        <div className="flex items-center gap-2">
          <Radio className="h-3.5 w-3.5 text-aircraft" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            ADS‑B · Aircraft
          </span>
          <span
            className={cn(
              "font-mono text-[11px] font-bold px-1.5 py-0.5 rounded",
              count > 0
                ? "bg-aircraft/20 text-aircraft"
                : "bg-muted text-muted-foreground",
            )}
          >
            {count}
          </span>
        </div>
        <div className="flex items-center gap-2">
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
      </div>

      {/* Column headers */}
      <div className="grid grid-cols-[20px_1fr_auto] gap-1 px-3 py-1.5 bg-muted/30 border-b border-border/30 shrink-0">
        <div />
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/70">
            Callsign · Alt · Speed · Heading
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/70 text-right">
          Dist
        </span>
      </div>

      {/* Content */}
      <div
        className="flex-1 overflow-y-auto min-h-0"
        style={{ maxHeight: "320px" }}
      >
        {isError && (
          <ErrorState
            variant="inline"
            message="ADS-B feed unavailable — showing demo data"
            className="px-3 py-2"
          />
        )}

        {isLoading && count === 0 ? (
          <div className="space-y-0.5 p-3">
            {(["a1", "a2", "a3", "a4"] as const).map((k) => (
              <SkeletonBlock key={k} className="h-10 w-full" />
            ))}
          </div>
        ) : aircraft.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-10 gap-3 text-center px-4"
            data-ocid="aircraft-empty"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-muted/30">
              <Plane
                className="h-5 w-5 text-muted-foreground"
                aria-hidden="true"
              />
            </div>
            <div>
              <p className="font-mono text-xs font-semibold text-muted-foreground uppercase tracking-widest">
                No Aircraft Detected
              </p>
              <p className="font-mono text-[11px] text-muted-foreground/60 mt-1">
                Scanning 250km radius…
              </p>
            </div>
          </div>
        ) : (
          aircraft.map((ac, i) => (
            <AircraftRow key={ac.icao24} aircraft={ac} index={i} />
          ))
        )}
      </div>
    </div>
  );
}
