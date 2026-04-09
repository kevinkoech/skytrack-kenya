import { SkeletonBlock } from "@/components/LoadingState";
import { cn } from "@/lib/utils";
import { Minus, TrendingDown, TrendingUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface AltitudeDisplayProps {
  altitudeM: number | null;
  isLoading: boolean;
  className?: string;
}

type AltitudeTrend = "up" | "down" | "stable";

function getAltitudeTrend(history: number[]): AltitudeTrend {
  if (history.length < 2) return "stable";
  const delta = history[history.length - 1] - history[history.length - 2];
  if (delta > 0.5) return "up";
  if (delta < -0.5) return "down";
  return "stable";
}

export function AltitudeDisplay({
  altitudeM,
  isLoading,
  className,
}: AltitudeDisplayProps) {
  const historyRef = useRef<number[]>([]);
  const [trend, setTrend] = useState<AltitudeTrend>("stable");
  const [display, setDisplay] = useState<number | null>(null);

  useEffect(() => {
    if (altitudeM === null) return;
    const hist = historyRef.current;
    hist.push(altitudeM);
    if (hist.length > 3) hist.shift();
    setTrend(getAltitudeTrend(hist));
    setDisplay(altitudeM);
  }, [altitudeM]);

  const TrendIcon =
    trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus;
  const trendColor =
    trend === "up"
      ? "text-elevation"
      : trend === "down"
        ? "text-destructive"
        : "text-muted-foreground";

  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-card shadow-instrument flex flex-col",
        className,
      )}
      data-ocid="altitude-display"
    >
      <div className="flex items-center justify-between px-3 py-2 border-b border-border/60 scanline">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          ALT · Altitude MSL
        </span>
        <span className="font-mono text-[10px] text-muted-foreground/60 uppercase tracking-wider">
          GPS
        </span>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-4 gap-2">
        {isLoading ? (
          <SkeletonBlock className="h-14 w-32" />
        ) : display !== null ? (
          <>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-6xl font-bold text-elevation leading-none tabular-nums">
                {Math.round(display)}
              </span>
              <span className="font-display text-2xl text-elevation/70 leading-none">
                m
              </span>
            </div>
            <div className="flex items-center gap-2">
              <TrendIcon
                className={cn("h-4 w-4", trendColor)}
                aria-hidden="true"
              />
              <span
                className={cn(
                  "font-mono text-[11px] uppercase tracking-widest",
                  trendColor,
                )}
              >
                {trend === "up"
                  ? "Ascending"
                  : trend === "down"
                    ? "Descending"
                    : "Level"}
              </span>
            </div>
            {/* Altitude in feet for aviation */}
            <span className="font-mono text-[11px] text-muted-foreground/60 tabular-nums mt-1">
              {Math.round(display * 3.28084).toLocaleString()} ft MSL
            </span>
          </>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <span className="font-display text-5xl font-bold text-muted-foreground/30 leading-none">
              —
            </span>
            <span className="font-mono text-[11px] text-muted-foreground/60 uppercase tracking-widest">
              No GPS Alt
            </span>
          </div>
        )}
      </div>

      {/* Vertical scale indicator */}
      {display !== null && (
        <div className="px-3 pb-3">
          <div className="h-1.5 rounded-full bg-muted/50 overflow-hidden">
            <div
              className="h-full rounded-full bg-elevation transition-all duration-700"
              style={{ width: `${Math.min(100, (display / 5200) * 100)}%` }}
            />
          </div>
          <div className="flex justify-between mt-0.5">
            <span className="font-mono text-[9px] text-muted-foreground/50">
              0
            </span>
            <span className="font-mono text-[9px] text-muted-foreground/50">
              5200m (Mt Kenya)
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
