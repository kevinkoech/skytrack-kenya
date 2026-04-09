import { ErrorState } from "@/components/ErrorState";
import { InlineLoader, SkeletonBlock } from "@/components/LoadingState";
import { cn } from "@/lib/utils";
import type { GeoPosition } from "@/types";
import { Crosshair, MapPin, Navigation } from "lucide-react";

interface LocationCardProps {
  position: GeoPosition | null;
  isLoading: boolean;
  error: string | null;
  className?: string;
}

function compassDir(deg: number | null): string {
  if (deg === null) return "—";
  const dirs = [
    "N",
    "NNE",
    "NE",
    "ENE",
    "E",
    "ESE",
    "SE",
    "SSE",
    "S",
    "SSW",
    "SW",
    "WSW",
    "W",
    "WNW",
    "NW",
    "NNW",
  ];
  return dirs[Math.round(deg / 22.5) % 16];
}

function accuracyLabel(acc: number): { label: string; color: string } {
  if (acc <= 5) return { label: "Excellent", color: "text-elevation" };
  if (acc <= 15) return { label: "Good", color: "text-elevation" };
  if (acc <= 50) return { label: "Fair", color: "text-aircraft" };
  return { label: "Poor", color: "text-destructive" };
}

export function LocationCard({
  position,
  isLoading,
  error,
  className,
}: LocationCardProps) {
  const acc = position ? accuracyLabel(position.accuracy) : null;

  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-card shadow-instrument flex flex-col",
        className,
      )}
      data-ocid="location-card"
    >
      <div className="flex items-center justify-between px-3 py-2 border-b border-border/60 scanline">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          GPS · Position
        </span>
        {isLoading && <InlineLoader />}
        {position && !isLoading && (
          <div className="flex items-center gap-1.5">
            <span
              className={cn("h-1.5 w-1.5 rounded-full bg-chart-3 pulse-dot")}
            />
            <span className="font-mono text-[10px] text-elevation uppercase tracking-widest">
              Live
            </span>
          </div>
        )}
      </div>

      <div className="flex-1 p-3 space-y-2">
        {error && <ErrorState variant="inline" message={error} />}

        {isLoading && (
          <div className="space-y-2">
            {(["s1", "s2", "s3"] as const).map((k) => (
              <SkeletonBlock key={k} className="h-7 w-full" />
            ))}
          </div>
        )}

        {position && !isLoading && (
          <>
            {/* Coordinate display */}
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded border border-border/50 bg-background/60 px-2.5 py-2">
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-0.5">
                  Latitude
                </p>
                <p className="font-mono text-sm font-semibold text-foreground tabular-nums">
                  {position.lat.toFixed(5)}°
                </p>
              </div>
              <div className="rounded border border-border/50 bg-background/60 px-2.5 py-2">
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-0.5">
                  Longitude
                </p>
                <p className="font-mono text-sm font-semibold text-foreground tabular-nums">
                  {position.lon.toFixed(5)}°
                </p>
              </div>
            </div>

            {/* Accuracy + Heading */}
            <div className="flex items-center justify-between gap-2 rounded border border-border/50 bg-background/60 px-2.5 py-2">
              <div className="flex items-center gap-2">
                <Crosshair className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  Accuracy
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
                  ±{position.accuracy.toFixed(0)}m
                </span>
                {acc && (
                  <span
                    className={cn(
                      "font-mono text-[10px] uppercase tracking-wider",
                      acc.color,
                    )}
                  >
                    {acc.label}
                  </span>
                )}
              </div>
            </div>

            {/* Heading + Speed */}
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center justify-between rounded border border-border/50 bg-background/60 px-2.5 py-2">
                <div className="flex items-center gap-1.5">
                  <Navigation className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    Heading
                  </span>
                </div>
                <span className="font-mono text-sm font-semibold text-foreground">
                  {position.heading !== null
                    ? compassDir(position.heading)
                    : "—"}
                </span>
              </div>
              <div className="flex items-center justify-between rounded border border-border/50 bg-background/60 px-2.5 py-2">
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    Speed
                  </span>
                </div>
                <span className="font-mono text-sm font-semibold text-foreground">
                  {position.speed !== null
                    ? `${(position.speed * 3.6).toFixed(1)} km/h`
                    : "—"}
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
