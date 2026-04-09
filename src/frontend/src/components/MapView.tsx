import { cn } from "@/lib/utils";
import type { Aircraft, Landmark } from "@/types";
import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix leaflet default icon paths broken by vite
(L.Icon.Default.prototype as { _getIconUrl?: unknown })._getIconUrl = undefined;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

interface MapViewProps {
  lat: number;
  lon: number;
  aircraft: Aircraft[];
  landmarks: Landmark[];
  className?: string;
}

// Custom SVG divIcons
function makePulseMarker(): L.DivIcon {
  return L.divIcon({
    className: "",
    html: `<div style="position:relative;display:flex;align-items:center;justify-content:center;width:24px;height:24px;">
      <div style="position:absolute;width:24px;height:24px;border-radius:50%;background:oklch(0.62 0.18 250/0.15);animation:ping 1.5s cubic-bezier(0,0,0.2,1) infinite;"></div>
      <div style="position:absolute;width:16px;height:16px;border-radius:50%;background:oklch(0.62 0.18 250/0.3);animation:ping 1.5s cubic-bezier(0,0,0.2,1) infinite;animation-delay:0.3s;"></div>
      <div style="position:relative;width:10px;height:10px;border-radius:50%;background:oklch(0.62 0.18 250);box-shadow:0 0 6px oklch(0.62 0.18 250/0.8);"></div>
    </div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
}

function makeAircraftIcon(heading: number | null): L.DivIcon {
  const rot = heading ?? 0;
  return L.divIcon({
    className: "",
    html: `<div title="aircraft" style="transform:rotate(${rot}deg);width:22px;height:22px;display:flex;align-items:center;justify-content:center;">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path d="M12 2L8 14H4l4 2v4l4-2 4 2v-4l4-2h-4L12 2z" fill="oklch(0.72 0.17 60)" stroke="oklch(0.72 0.17 60/0.4)" stroke-width="0.5"/>
      </svg>
    </div>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  });
}

function makeMountainIcon(): L.DivIcon {
  return L.divIcon({
    className: "",
    html: `<div style="width:20px;height:20px;display:flex;align-items:center;justify-content:center;">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
        <path d="M3 20l9-16 9 16H3z" fill="oklch(0.7 0.16 175/0.8)" stroke="oklch(0.7 0.16 175)" stroke-width="1"/>
      </svg>
    </div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 20],
  });
}

// Inject ping keyframe once
if (
  typeof document !== "undefined" &&
  !document.getElementById("leaflet-ping-style")
) {
  const style = document.createElement("style");
  style.id = "leaflet-ping-style";
  style.textContent = `
    @keyframes ping { 75%,100%{transform:scale(2);opacity:0} }
    .leaflet-container { font-family: inherit; background: oklch(0.12 0.008 240); }
    .leaflet-tile { filter: brightness(0.75) saturate(0.4) hue-rotate(200deg); }
    .leaflet-control-zoom a { background: oklch(0.16 0.01 240) !important; color: oklch(0.93 0.006 220) !important; border-color: oklch(0.24 0.01 240) !important; }
    .leaflet-popup-content-wrapper { background: oklch(0.16 0.01 240); border: 1px solid oklch(0.24 0.01 240); color: oklch(0.93 0.006 220); border-radius: 4px; }
    .leaflet-popup-tip { background: oklch(0.16 0.01 240); }
    .leaflet-popup-content { font-family: 'Geist Mono', monospace; font-size: 11px; margin: 8px 10px; }
  `;
  document.head.appendChild(style);
}

export function MapView({
  lat,
  lon,
  aircraft,
  landmarks,
  className,
}: MapViewProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const userMarkerRef = useRef<L.Marker | null>(null);
  const aircraftLayerRef = useRef<L.LayerGroup | null>(null);
  const landmarkLayerRef = useRef<L.LayerGroup | null>(null);
  const initCoordsRef = useRef({ lat, lon });

  // Init map once — reads coords from ref to avoid stale closure lint warning
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;
    const { lat: initLat, lon: initLon } = initCoordsRef.current;

    const map = L.map(mapContainerRef.current, {
      center: [initLat, initLon],
      zoom: 8,
      zoomControl: true,
      attributionControl: false,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
    }).addTo(map);

    L.control.attribution({ prefix: "© OSM" }).addTo(map);

    // User marker
    const userMarker = L.marker([initLat, initLon], {
      icon: makePulseMarker(),
    }).addTo(map);
    userMarker.bindTooltip("You are here", { permanent: false, className: "" });

    // Layer groups
    const aircraftLayer = L.layerGroup().addTo(map);
    const landmarkLayer = L.layerGroup().addTo(map);

    mapRef.current = map;
    userMarkerRef.current = userMarker;
    aircraftLayerRef.current = aircraftLayer;
    landmarkLayerRef.current = landmarkLayer;

    return () => {
      map.remove();
      mapRef.current = null;
      userMarkerRef.current = null;
      aircraftLayerRef.current = null;
      landmarkLayerRef.current = null;
    };
  }, []);

  // Update user position
  useEffect(() => {
    if (!mapRef.current || !userMarkerRef.current) return;
    userMarkerRef.current.setLatLng([lat, lon]);
    mapRef.current.setView([lat, lon], mapRef.current.getZoom(), {
      animate: true,
    });
  }, [lat, lon]);

  // Update aircraft markers
  useEffect(() => {
    const layer = aircraftLayerRef.current;
    if (!layer) return;
    layer.clearLayers();
    for (const ac of aircraft) {
      if (ac.lat === null || ac.lon === null) continue;
      const altFt =
        ac.altitudeM !== null ? Math.round(ac.altitudeM * 3.28084) : null;
      const speedKts =
        ac.groundSpeedKmh !== null
          ? Math.round(ac.groundSpeedKmh / 1.852)
          : null;
      const marker = L.marker([ac.lat, ac.lon], {
        icon: makeAircraftIcon(ac.trackDeg),
      });
      const altStr = altFt !== null ? `${altFt.toLocaleString()} ft` : "—";
      const spdStr = speedKts !== null ? `${speedKts} kts` : "—";
      const distStr = ac.distanceKm !== null ? `${ac.distanceKm} km` : "—";
      marker.bindTooltip(
        `<strong>${ac.callsign || ac.icao24.toUpperCase()}</strong><br/>Alt: ${altStr}<br/>Spd: ${spdStr}<br/>Dist: ${distStr}`,
        { permanent: false },
      );
      layer.addLayer(marker);
    }
  }, [aircraft]);

  // Update landmark markers
  useEffect(() => {
    const layer = landmarkLayerRef.current;
    if (!layer) return;
    layer.clearLayers();
    const mountains = landmarks.filter((l) => l.type === "mountain");
    for (const lm of mountains) {
      const marker = L.marker([lm.lat, lm.lon], { icon: makeMountainIcon() });
      marker.bindTooltip(
        `<strong>${lm.name}</strong>${lm.elevationM ? `<br/>${lm.elevationM.toLocaleString()} m` : ""}<br/>${lm.distanceKm} km away`,
        { permanent: false },
      );
      layer.addLayer(marker);
    }
  }, [landmarks]);

  return (
    <div
      className={cn(
        "rounded-lg border border-border overflow-hidden shadow-instrument relative",
        className,
      )}
      data-ocid="map-view"
    >
      <div className="flex items-center justify-between px-3 py-2 border-b border-border/60 scanline bg-card shrink-0">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          Map · Kenya Region
        </span>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ background: "oklch(0.62 0.18 250)" }}
            />
            <span className="font-mono text-[10px] text-muted-foreground">
              You
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded"
              style={{ background: "oklch(0.72 0.17 60)" }}
            />
            <span className="font-mono text-[10px] text-muted-foreground">
              Aircraft
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5"
              style={{
                background: "oklch(0.7 0.16 175)",
                clipPath: "polygon(50% 0,100% 100%,0 100%)",
              }}
            />
            <span className="font-mono text-[10px] text-muted-foreground">
              Mountain
            </span>
          </div>
        </div>
      </div>
      <div
        ref={mapContainerRef}
        className="w-full"
        style={{ height: "380px" }}
      />
    </div>
  );
}
