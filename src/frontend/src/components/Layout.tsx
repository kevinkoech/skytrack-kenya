import { cn } from "@/lib/utils";
import { Plane, Radio, Satellite } from "lucide-react";
import { useEffect, useState } from "react";

interface LayoutProps {
  children: React.ReactNode;
  className?: string;
  gpsActive?: boolean;
  adsbActive?: boolean;
  wxActive?: boolean;
}

function EATClock() {
  const [time, setTime] = useState<string>("");
  const [date, setDate] = useState<string>("");

  useEffect(() => {
    function tick() {
      const now = new Date();
      const eat = new Intl.DateTimeFormat("en-KE", {
        timeZone: "Africa/Nairobi",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(now);
      const d = new Intl.DateTimeFormat("en-KE", {
        timeZone: "Africa/Nairobi",
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric",
      }).format(now);
      setTime(eat);
      setDate(d);
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex flex-col items-end min-w-0" data-ocid="eat-clock">
      <span className="font-mono text-sm font-semibold text-foreground tabular-nums leading-none">
        {time}
      </span>
      <span className="font-mono text-[10px] text-muted-foreground tracking-widest mt-0.5">
        EAT · {date}
      </span>
    </div>
  );
}

function StatusPip({ active, label }: { active: boolean; label: string }) {
  return (
    <div className="flex items-center gap-1.5" title={label}>
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          active ? "bg-chart-3 pulse-dot" : "bg-muted-foreground/40",
        )}
        aria-label={`${label} ${active ? "active" : "inactive"}`}
      />
    </div>
  );
}

export function Layout({
  children,
  className,
  gpsActive = false,
  adsbActive = false,
  wxActive = false,
}: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* ─── Header ──────────────────────────────────────────────────────── */}
      <header
        className="sticky top-0 z-50 flex items-center justify-between gap-4 border-b border-border bg-card px-4 py-2.5 shadow-xs"
        data-ocid="app-header"
      >
        {/* Brand */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-primary/30 bg-primary/10">
            <Plane className="h-4 w-4 text-primary" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h1 className="font-display text-base font-semibold text-foreground leading-none tracking-tight">
              SkyTrack Kenya
            </h1>
            <p className="font-mono text-[10px] text-muted-foreground tracking-widest mt-0.5 uppercase">
              Situational Awareness
            </p>
          </div>
        </div>

        {/* Status indicators */}
        <div className="hidden sm:flex items-center gap-3 px-3 py-1 rounded border border-border bg-background/50">
          <StatusPip active={gpsActive} label="GPS" />
          <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
            GPS
          </span>
          <div className="h-3 w-px bg-border" />
          <StatusPip active={adsbActive} label="ADS-B" />
          <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
            ADS‑B
          </span>
          <div className="h-3 w-px bg-border" />
          <StatusPip active={wxActive} label="Weather" />
          <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
            WX
          </span>
        </div>

        {/* Nav icons */}
        <div className="hidden md:flex items-center gap-1">
          <button
            type="button"
            className="flex h-7 w-7 items-center justify-center rounded text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
            aria-label="Radar view"
          >
            <Radio className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            className="flex h-7 w-7 items-center justify-center rounded text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
            aria-label="Satellite view"
          >
            <Satellite className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Clock */}
        <EATClock />
      </header>

      {/* ─── Main content ─────────────────────────────────────────────────── */}
      <main className={cn("flex-1 bg-background", className)}>{children}</main>

      {/* ─── Footer ───────────────────────────────────────────────────────── */}
      <footer className="border-t border-border bg-card/80 px-4 py-2">
        <p className="font-mono text-center text-[10px] text-muted-foreground tracking-wide">
          © {new Date().getFullYear()} · Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
