import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AlertTriangle, RefreshCw, WifiOff } from "lucide-react";

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  className?: string;
  variant?: "full" | "inline" | "banner";
}

export function ErrorState({
  title = "Data unavailable",
  message = "An error occurred while fetching data.",
  onRetry,
  className,
  variant = "full",
}: ErrorStateProps) {
  if (variant === "inline") {
    return (
      <div
        className={cn("flex items-center gap-2 text-destructive", className)}
        data-ocid="error-state-inline"
        role="alert"
      >
        <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="font-mono text-xs truncate">{message}</span>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="ml-auto shrink-0 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Retry"
          >
            <RefreshCw className="h-3 w-3" />
          </button>
        )}
      </div>
    );
  }

  if (variant === "banner") {
    return (
      <div
        className={cn(
          "flex items-center gap-3 rounded border border-destructive/30 bg-destructive/10 px-4 py-2.5",
          className,
        )}
        data-ocid="error-state-banner"
        role="alert"
      >
        <WifiOff
          className="h-4 w-4 shrink-0 text-destructive"
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1">
          <p className="font-mono text-xs font-medium text-destructive uppercase tracking-wider">
            {title}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground truncate">
            {message}
          </p>
        </div>
        {onRetry && (
          <Button
            size="sm"
            variant="outline"
            onClick={onRetry}
            className="shrink-0 h-7 text-xs border-destructive/40 text-destructive hover:bg-destructive/10"
            data-ocid="error-retry-btn"
          >
            <RefreshCw className="mr-1.5 h-3 w-3" aria-hidden="true" />
            Retry
          </Button>
        )}
      </div>
    );
  }

  // full variant
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-4 p-8 text-center",
        className,
      )}
      data-ocid="error-state-full"
      role="alert"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-destructive/30 bg-destructive/10">
        <AlertTriangle
          className="h-6 w-6 text-destructive"
          aria-hidden="true"
        />
      </div>
      <div>
        <p className="font-mono text-sm font-semibold text-destructive uppercase tracking-widest">
          {title}
        </p>
        <p className="mt-1.5 max-w-xs text-xs text-muted-foreground leading-relaxed">
          {message}
        </p>
      </div>
      {onRetry && (
        <Button
          size="sm"
          variant="outline"
          onClick={onRetry}
          className="border-destructive/40 text-destructive hover:bg-destructive/10"
          data-ocid="error-retry-btn"
        >
          <RefreshCw className="mr-2 h-3.5 w-3.5" aria-hidden="true" />
          Try Again
        </Button>
      )}
    </div>
  );
}
