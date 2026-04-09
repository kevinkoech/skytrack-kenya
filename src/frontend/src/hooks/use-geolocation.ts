import type { GeoPosition } from "@/types";
import { useCallback, useEffect, useRef, useState } from "react";

interface GeolocationState {
  position: GeoPosition | null;
  error: string | null;
  isLoading: boolean;
  isSupported: boolean;
}

const GEOLOCATION_OPTIONS: PositionOptions = {
  enableHighAccuracy: true,
  timeout: 10_000,
  maximumAge: 0,
};

export function useGeolocation(): GeolocationState {
  const [position, setPosition] = useState<GeoPosition | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const watchIdRef = useRef<number | null>(null);

  const isSupported =
    typeof navigator !== "undefined" && "geolocation" in navigator;

  const onSuccess = useCallback((pos: GeolocationPosition) => {
    setPosition({
      lat: pos.coords.latitude,
      lon: pos.coords.longitude,
      altitude: pos.coords.altitude,
      accuracy: pos.coords.accuracy,
      heading: pos.coords.heading,
      speed: pos.coords.speed,
      timestamp: pos.timestamp,
    });
    setError(null);
    setIsLoading(false);
  }, []);

  const onError = useCallback((err: GeolocationPositionError) => {
    const messages: Record<number, string> = {
      [GeolocationPositionError.PERMISSION_DENIED]:
        "Location access denied. Please enable GPS permissions.",
      [GeolocationPositionError.POSITION_UNAVAILABLE]:
        "Position unavailable. Check device GPS.",
      [GeolocationPositionError.TIMEOUT]:
        "Location request timed out. Retrying…",
    };
    setError(messages[err.code] ?? "Unable to determine location.");
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isSupported) {
      setError("Geolocation is not supported by this browser.");
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    // Initial fetch
    navigator.geolocation.getCurrentPosition(
      onSuccess,
      onError,
      GEOLOCATION_OPTIONS,
    );

    // Continuous watch
    watchIdRef.current = navigator.geolocation.watchPosition(
      onSuccess,
      onError,
      GEOLOCATION_OPTIONS,
    );

    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
        watchIdRef.current = null;
      }
    };
  }, [isSupported, onSuccess, onError]);

  return { position, error, isLoading, isSupported };
}
