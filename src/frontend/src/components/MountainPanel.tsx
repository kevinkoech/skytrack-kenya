import { InlineLoader, SkeletonBlock } from "@/components/LoadingState";
import { cn } from "@/lib/utils";
import type { Landmark } from "@/types";
import { Mountain } from "lucide-react";

interface MountainPanelProps {
  mountains: Landmark[];
  isLoading: boolean;
  className?: string;
}

interface MountainRowProps {
  landmark: Landmark;
  rank: number;
}

function MountainRow({ landmark, rank }: MountainRowProps) {
  const isNearest = rank === 0;
  return (
    <div
      className={cn(
        "flex items-start justify-between gap-3 px-3 py-2.5 border-b border-border/30 last:border-0",
        isNearest && "bg-muted/20",
      )}
      data-ocid={`mountain-row-${rank}`}
    >
      <div className="flex items-start gap-2.5 min-w-0">
        <div
          className={cn(
            "flex h-5 w-5 shrink-0 items-center justify-center rounded font-mono text-[10px] font-bold mt-0.5",
            isNearest
              ? "bg-elevation/20 text-elevation"
              : "bg-muted/50 text-muted-foreground",
          )}
        >
          {rank + 1}
        </div>
        <div className="min-w-0">
          <p
            className={cn(
              "font-mono text-sm font-semibold truncate",
              isNearest ? "text-elevation" : "text-foreground",
            )}
          >
            {landmark.name}
          </p>
          {landmark.elevationM && (
            <p className="font-mono text-[11px] text-muted-foreground mt-0.5">
              {landmark.elevationM.toLocaleString()} m elevation
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col items-end shrink-0">
        <span className="font-mono text-sm font-semibold text-foreground tabular-nums">
          {landmark.distanceKm < 100
            ? landmark.distanceKm.toFixed(1)
            : Math.round(landmark.distanceKm)}
        </span>
        <span className="font-mono text-[10px] text-muted-foreground">km</span>
      </div>
    </div>
  );
}

export function MountainPanel({
  mountains,
  isLoading,
  className,
}: MountainPanelProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-card shadow-instrument flex flex-col overflow-hidden",
        className,
      )}
      data-ocid="mountain-panel"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-border/60 scanline shrink-0">
        <div className="flex items-center gap-2">
          <Mountain className="h-3.5 w-3.5 text-elevation" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Terrain · Mountains
          </span>
        </div>
        {isLoading && <InlineLoader />}
      </div>

      {/* Nearest mountain hero */}
      {!isLoading && mountains.length > 0 && (
        <div className="px-3 py-3 border-b border-border/30 bg-muted/10">
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground mb-1">
            Nearest Peak
          </p>
          <div className="flex items-baseline justify-between">
            <span className="font-display text-lg font-bold text-elevation">
              {mountains[0].name}
            </span>
            <span className="font-mono text-2xl font-bold text-foreground tabular-nums">
              {mountains[0].distanceKm < 100
                ? mountains[0].distanceKm.toFixed(1)
                : Math.round(mountains[0].distanceKm)}
              <span className="font-mono text-sm text-muted-foreground ml-1">
                km
              </span>
            </span>
          </div>
          {mountains[0].elevationM && (
            <p className="font-mono text-xs text-muted-foreground mt-0.5">
              Summit: {mountains[0].elevationM.toLocaleString()} m ·{" "}
              {Math.round(mountains[0].elevationM * 3.28084).toLocaleString()}{" "}
              ft
            </p>
          )}
        </div>
      )}

      {/* Full list */}
      <div className="flex-1 overflow-y-auto min-h-0">
        {isLoading ? (
          <div className="space-y-0.5 p-3">
            {(["m1", "m2", "m3", "m4"] as const).map((k) => (
              <SkeletonBlock key={k} className="h-10 w-full" />
            ))}
          </div>
        ) : mountains.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-8 gap-2 text-center px-4"
            data-ocid="mountain-empty"
          >
            <Mountain
              className="h-8 w-8 text-muted-foreground/30"
              aria-hidden="true"
            />
            <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
              No mountain data
            </p>
          </div>
        ) : (
          mountains.map((m, i) => (
            <MountainRow key={m.name} landmark={m} rank={i} />
          ))
        )}
      </div>
    </div>
  );
}
