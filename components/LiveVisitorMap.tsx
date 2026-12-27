"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { LayerGroup, Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";
import { Globe } from "lucide-react";
import { cn, formatRelativeTime } from "@/lib/utils";

export interface VisitorMapSession {
  sessionId: string;
  city: string;
  region: string;
  country: string;
  lat: number | null;
  lon: number | null;
  deviceType: string;
  lastPath: string;
  lastSeenAt: string;
  isActive: boolean;
}

interface MapCluster {
  key: string;
  label: string;
  country: string;
  lat: number;
  lon: number;
  count: number;
  activeCount: number;
  sampleSession: VisitorMapSession;
}

// Fallback coordinates for older sessions saved before latitude/longitude columns existed
const CITY_COORDS: Record<string, [number, number]> = {
  kolkata: [22.5726, 88.3639],
  matigara: [26.7167, 88.3833],
  siliguri: [26.7271, 88.3953],
  mumbai: [19.076, 72.8777],
  delhi: [28.7041, 77.1025],
  "new delhi": [28.6139, 77.209],
  gurugram: [28.4595, 77.0266],
  noida: [28.5355, 77.391],
  bengaluru: [12.9716, 77.5946],
  bangalore: [12.9716, 77.5946],
  hyderabad: [17.385, 78.4867],
  chennai: [13.0827, 80.2707],
  pune: [18.5204, 73.8567],
  ahmedabad: [23.0225, 72.5714],
  jaipur: [26.9124, 75.7873],
  lucknow: [26.8467, 80.9462],
  patna: [25.5941, 85.1376],
  bhubaneswar: [20.2961, 85.8245],
  guwahati: [26.1445, 91.7362],
  kochi: [9.9312, 76.2673],
  chandigarh: [30.7333, 76.7794],
  indore: [22.7196, 75.8577],
  nagpur: [21.1458, 79.0882],
  singapore: [1.3521, 103.8198],
  dubai: [25.2048, 55.2708],
  london: [51.5072, -0.1276],
  frankfurt: [50.1109, 8.6821],
  paris: [48.8566, 2.3522],
  amsterdam: [52.3676, 4.9041],
  "new york": [40.7128, -74.006],
  "san francisco": [37.7749, -122.4194],
  "los angeles": [34.0522, -118.2437],
  chicago: [41.8781, -87.6298],
  ashburn: [39.0438, -77.4874],
  "council bluffs": [41.2619, -95.8608],
  "the dalles": [45.5946, -121.1787],
  boardman: [45.8399, -119.7006],
  columbus: [39.9612, -82.9988],
  toronto: [43.6532, -79.3832],
  tokyo: [35.6762, 139.6503],
  sydney: [-33.8688, 151.2093],
  dhaka: [23.8103, 90.4125],
  kathmandu: [27.7172, 85.324],
};

const COUNTRY_COORDS: Record<string, [number, number]> = {
  IN: [22.5, 79.0],
  US: [39.8, -98.5],
  GB: [54.0, -2.5],
  UK: [54.0, -2.5],
  SG: [1.35, 103.82],
  AE: [24.2, 54.4],
  DE: [51.1, 10.4],
  FR: [46.2, 2.2],
  NL: [52.1, 5.3],
  CA: [56.1, -106.3],
  AU: [-25.3, 133.8],
  JP: [36.2, 138.3],
  BD: [23.7, 90.35],
  NP: [28.39, 84.12],
  CN: [35.86, 104.19],
  HK: [22.3, 114.17],
  ID: [-0.79, 113.92],
  MY: [4.21, 101.98],
  BR: [-14.23, -51.92],
  RU: [61.5, 105.3],
};

// Minimalist light Google Map style matching the clean white/slate/navy admin UI
const GOOGLE_LIGHT_STYLE = [
  { elementType: "geometry", stylers: [{ color: "#f4f6f8" }] },
  { elementType: "labels.icon", stylers: [{ visibility: "off" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#64748b" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#ffffff" }] },
  { featureType: "administrative.country", elementType: "geometry.stroke", stylers: [{ color: "#cbd5e1" }, { weight: 1 }] },
  { featureType: "administrative.province", elementType: "geometry.stroke", stylers: [{ color: "#e2e8f0" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#e2e8f0" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#cbd5e1" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#dbeafe" }] },
  { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#94a3b8" }] },
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
];

type GoogleMapsApi = {
  maps: {
    Map: new (el: HTMLElement, opts: Record<string, unknown>) => GoogleMapInstance;
    InfoWindow: new (opts?: Record<string, unknown>) => GoogleInfoWindow;
    LatLng: new (lat: number, lng: number) => unknown;
    OverlayView: {
      new (): GoogleOverlayView;
      prototype: GoogleOverlayView;
    };
  };
};

interface GoogleMapInstance {
  setCenter: (pos: { lat: number; lng: number }) => void;
  setZoom: (z: number) => void;
  panTo: (pos: { lat: number; lng: number }) => void;
}

interface GoogleInfoWindow {
  setContent: (html: string) => void;
  setPosition: (pos: { lat: number; lng: number }) => void;
  open: (opts: { map: GoogleMapInstance }) => void;
  close: () => void;
}

interface GoogleOverlayView {
  setMap: (map: GoogleMapInstance | null) => void;
  getPanes: () => { overlayMouseTarget: HTMLElement } | null;
  getProjection: () => {
    fromLatLngToDivPixel: (latLng: unknown) => { x: number; y: number } | null;
  } | null;
  onAdd(): void;
  draw(): void;
  onRemove(): void;
}

declare global {
  interface Window {
    google?: GoogleMapsApi;
    __irGoogleMapsPromise?: Promise<GoogleMapsApi>;
  }
}

function loadGoogleMapsScript(apiKey: string): Promise<GoogleMapsApi> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("SSR"));
  }
  if (window.google?.maps?.Map) {
    return Promise.resolve(window.google);
  }
  if (window.__irGoogleMapsPromise) {
    return window.__irGoogleMapsPromise;
  }
  window.__irGoogleMapsPromise = new Promise<GoogleMapsApi>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      "script[data-ir-google-maps='true']"
    );
    if (existing) {
      existing.addEventListener("load", () =>
        window.google?.maps ? resolve(window.google) : reject(new Error("Google Maps unavailable"))
      );
      existing.addEventListener("error", () => reject(new Error("Google Maps failed to load")));
      return;
    }
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(
      apiKey
    )}&v=weekly`;
    script.async = true;
    script.defer = true;
    script.dataset.irGoogleMaps = "true";
    script.onload = () => {
      if (window.google?.maps?.Map) resolve(window.google);
      else reject(new Error("Google Maps API missing"));
    };
    script.onerror = () => {
      script.remove();
      window.__irGoogleMapsPromise = undefined;
      reject(new Error("Failed loading Google Maps script"));
    };
    document.head.appendChild(script);
  });
  return window.__irGoogleMapsPromise;
}

function resolveCoords(s: VisitorMapSession): [number, number] | null {
  if (
    s.lat !== null &&
    s.lon !== null &&
    Number.isFinite(s.lat) &&
    Number.isFinite(s.lon)
  ) {
    return [s.lat, s.lon];
  }
  const cityKey = s.city.trim().toLowerCase();
  if (cityKey && CITY_COORDS[cityKey]) return CITY_COORDS[cityKey];
  const countryKey = s.country.trim().toUpperCase();
  if (countryKey && COUNTRY_COORDS[countryKey]) return COUNTRY_COORDS[countryKey];
  return null;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildTooltipHtml(c: MapCluster): string {
  const isLive = c.activeCount > 0;
  const statusLine = isLive
    ? `<span style="color:#16a34a;font-weight:700;">● LIVE NOW (${c.activeCount})</span>`
    : `<span style="color:#64748b;">Last seen ${escapeHtml(
        formatRelativeTime(c.sampleSession.lastSeenAt)
      )}</span>`;
  return `
    <div style="font-size:12px;line-height:1.45;min-width:170px;padding:2px 0;">
      <div style="font-weight:700;color:#111827;">${escapeHtml(
        c.label
      )} <span style="font-weight:500;color:#64748b;">(${escapeHtml(
    c.country
  )})</span></div>
      <div style="margin-top:2px;">${statusLine} · ${c.count} visit${
    c.count === 1 ? "" : "s"
  }</div>
      <div style="margin-top:2px;font-size:11px;color:#475569;">${escapeHtml(
        c.sampleSession.deviceType
      )} · ${escapeHtml(c.sampleSession.lastPath)}</div>
      <div style="margin-top:3px;font-size:10.5px;color:#1e3a8a;">Click marker for full journey</div>
    </div>
  `;
}

function buildMarkerHtml(c: MapCluster): string {
  const isLive = c.activeCount > 0;
  const size = isLive ? 14 : 11;
  return `
    <div class="ir-map-marker-wrap" style="width:${size}px;height:${size}px;cursor:pointer;">
      ${isLive ? '<span class="ir-map-pulse"></span>' : ""}
      <span class="ir-map-dot" style="width:${size}px;height:${size}px;background:${
    isLive ? "#16a34a" : "#1e3a8a"
  };"></span>
      ${
        c.count > 1
          ? `<span class="ir-map-count ${isLive ? "ir-map-count--live" : ""}">${
              c.count
            }</span>`
          : ""
      }
    </div>
  `;
}

export function LiveVisitorMap({
  sessions,
  onSelectSession,
  embedded = false,
  apiKey,
}: {
  sessions: VisitorMapSession[];
  onSelectSession: (sessionId: string) => void;
  embedded?: boolean;
  apiKey?: string;
}) {
  const googleMapsKey =
    apiKey?.trim() || process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY?.trim() || "";
  const [region, setRegion] = useState<"world" | "india">("world");
  const [failedKey, setFailedKey] = useState<string | null>(null);
  const engine: "google" | "esri" =
    googleMapsKey && failedKey !== googleMapsKey ? "google" : "esri";

  const containerRef = useRef<HTMLDivElement | null>(null);
  const onSelectRef = useRef(onSelectSession);

  // Google Maps refs
  const gMapRef = useRef<GoogleMapInstance | null>(null);
  const gApiRef = useRef<GoogleMapsApi | null>(null);
  const gInfoRef = useRef<GoogleInfoWindow | null>(null);
  const gOverlaysRef = useRef<GoogleOverlayView[]>([]);

  // Leaflet fallback refs
  const lMapRef = useRef<LeafletMap | null>(null);
  const lGroupRef = useRef<LayerGroup | null>(null);
  const lApiRef = useRef<typeof import("leaflet") | null>(null);

  useEffect(() => {
    onSelectRef.current = onSelectSession;
  }, [onSelectSession]);

  const clusters = useMemo<MapCluster[]>(() => {
    const map = new Map<string, MapCluster>();
    for (const s of sessions) {
      const coords = resolveCoords(s);
      if (!coords) continue;
      const [lat, lon] = coords;
      const key = `${Math.round(lat * 4) / 4},${Math.round(lon * 4) / 4}`;
      const label =
        [s.city, s.region].filter(Boolean).join(", ") || s.country || "Unknown";
      const existing = map.get(key);
      if (existing) {
        existing.count += 1;
        if (s.isActive) existing.activeCount += 1;
        if (s.isActive && !existing.sampleSession.isActive) {
          existing.sampleSession = s;
        }
      } else {
        map.set(key, {
          key,
          label,
          country: s.country || "Unknown",
          lat,
          lon,
          count: 1,
          activeCount: s.isActive ? 1 : 0,
          sampleSession: s,
        });
      }
    }
    return Array.from(map.values()).sort((a, b) => a.activeCount - b.activeCount);
  }, [sessions]);

  const activePinsCount = clusters.reduce((acc, c) => acc + c.activeCount, 0);
  const mappedTotalCount = clusters.reduce((acc, c) => acc + c.count, 0);

  const renderGoogleMarkers = useCallback((list: MapCluster[]) => {
    const g = gApiRef.current;
    const map = gMapRef.current;
    if (!g || !map) return;

    // Clear old overlays
    for (const ov of gOverlaysRef.current) ov.setMap(null);
    gOverlaysRef.current = [];

    if (!gInfoRef.current) {
      gInfoRef.current = new g.maps.InfoWindow({ disableAutoPan: true });
    }
    const info = gInfoRef.current;

    const gApi = g;
    const gMap = map;
    for (const c of list) {
      class PulseMarker extends gApi.maps.OverlayView {
        div: HTMLDivElement | null = null;
        onAdd() {
          const el = document.createElement("div");
          el.style.position = "absolute";
          el.style.zIndex = c.activeCount > 0 ? "50" : "10";
          el.innerHTML = buildMarkerHtml(c);
          el.addEventListener("mouseenter", () => {
            info.setContent(buildTooltipHtml(c));
            info.setPosition({ lat: c.lat, lng: c.lon });
            info.open({ map: gMap });
          });
          el.addEventListener("mouseleave", () => {
            info.close();
          });
          el.addEventListener("click", () => {
            onSelectRef.current(c.sampleSession.sessionId);
          });
          this.div = el;
          this.getPanes()?.overlayMouseTarget.appendChild(el);
        }
        draw() {
          const proj = this.getProjection();
          if (!proj || !this.div) return;
          const pt = proj.fromLatLngToDivPixel(new gApi.maps.LatLng(c.lat, c.lon));
          if (!pt) return;
          const offset = c.activeCount > 0 ? 7 : 5.5;
          this.div.style.left = `${pt.x - offset}px`;
          this.div.style.top = `${pt.y - offset}px`;
        }
        onRemove() {
          this.div?.parentNode?.removeChild(this.div);
          this.div = null;
        }
      }
      const overlay = new PulseMarker();
      overlay.setMap(gMap);
      gOverlaysRef.current.push(overlay);
    }
  }, []);

  const renderLeafletMarkers = useCallback((list: MapCluster[]) => {
    const L = lApiRef.current;
    const group = lGroupRef.current;
    if (!L || !group) return;
    group.clearLayers();

    for (const c of list) {
      const isLive = c.activeCount > 0;
      const size = isLive ? 14 : 11;
      const icon = L.divIcon({
        html: buildMarkerHtml(c),
        className: "",
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
      });
      const marker = L.marker([c.lat, c.lon], {
        icon,
        zIndexOffset: isLive ? 1000 : 0,
      });
      marker.bindTooltip(buildTooltipHtml(c), {
        direction: "top",
        offset: [0, -10],
        opacity: 0.98,
      });
      marker.on("click", () => {
        onSelectRef.current(c.sampleSession.sessionId);
      });
      marker.addTo(group);
    }
  }, []);

  // Initialize active map engine (Google Maps preferred; Esri Light Gray automatic fallback)
  useEffect(() => {
    let cancelled = false;
    const container = containerRef.current;
    if (!container) return;

    if (engine === "google" && googleMapsKey) {
      loadGoogleMapsScript(googleMapsKey)
        .then((g) => {
          if (cancelled || !containerRef.current) return;
          gApiRef.current = g;
          const map = new g.maps.Map(containerRef.current, {
            center: { lat: 21, lng: 18 },
            zoom: 2,
            minZoom: 2,
            maxZoom: 18,
            styles: GOOGLE_LIGHT_STYLE,
            mapTypeControl: false,
            streetViewControl: false,
            fullscreenControl: true,
            zoomControl: true,
            scrollwheel: true,
            gestureHandling: "greedy",
          });
          gMapRef.current = map;
          renderGoogleMarkers(clusters);
        })
        .catch(() => {
          if (!cancelled) setFailedKey(googleMapsKey);
        });

      return () => {
        cancelled = true;
        for (const ov of gOverlaysRef.current) ov.setMap(null);
        gOverlaysRef.current = [];
        gMapRef.current = null;
      };
    }

    // Free, zero-API-key Esri World Light Gray + Reference Labels via Leaflet
    (async () => {
      const L = await import("leaflet");
      if (cancelled || !containerRef.current || lMapRef.current) return;
      lApiRef.current = L;

      const map = L.map(containerRef.current, {
        center: [21, 18],
        zoom: 2,
        minZoom: 2,
        maxZoom: 16,
        worldCopyJump: true,
        scrollWheelZoom: true,
        touchZoom: true,
        dragging: true,
      });

      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
        {
          attribution: "Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ",
          maxZoom: 16,
        }
      ).addTo(map);
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}",
        { maxZoom: 16 }
      ).addTo(map);

      const group = L.layerGroup().addTo(map);
      lMapRef.current = map;
      lGroupRef.current = group;
      renderLeafletMarkers(clusters);
    })();

    return () => {
      cancelled = true;
      if (lMapRef.current) {
        lMapRef.current.remove();
        lMapRef.current = null;
        lGroupRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [engine, googleMapsKey]);

  // Update markers whenever sessions refresh
  useEffect(() => {
    if (engine === "google") renderGoogleMarkers(clusters);
    else renderLeafletMarkers(clusters);
  }, [clusters, engine, renderGoogleMarkers, renderLeafletMarkers]);

  // Smooth zoom toggle between World and India
  useEffect(() => {
    if (engine === "google" && gMapRef.current) {
      if (region === "india") {
        gMapRef.current.panTo({ lat: 22.5, lng: 80.5 });
        gMapRef.current.setZoom(5);
      } else {
        gMapRef.current.panTo({ lat: 21, lng: 18 });
        gMapRef.current.setZoom(2);
      }
    } else if (engine === "esri" && lMapRef.current) {
      if (region === "india") {
        lMapRef.current.flyTo([22.5, 80.5], 5, { duration: 0.7 });
      } else {
        lMapRef.current.flyTo([21, 18], 2, { duration: 0.7 });
      }
    }
  }, [region, engine]);

  return (
    <div
      className={cn(
        embedded
          ? "p-5"
          : "rounded-xl border border-[#ebeef3] bg-white p-5 shadow-[0_2px_10px_rgba(16,24,40,0.03)]"
      )}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#eff6ff] text-[#1e3a8a]">
            <Globe className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-[15px] font-semibold text-[#111827]">
              Live Visitor Map
            </h3>
            <p className="text-[12px] text-[#6b7280]">
              {mappedTotalCount} mapped visit{mappedTotalCount === 1 ? "" : "s"} ·{" "}
              <span className="font-semibold text-[#16a34a]">
                {activePinsCount} live now
              </span>{" "}
              · Powered by {engine === "google" ? "Google Maps" : "Esri Light Gray"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-3 text-[11.5px] text-[#6b7280] sm:flex">
            <span className="inline-flex items-center gap-1.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#16a34a] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#16a34a]" />
              </span>
              Live Now
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#1e3a8a]" />
              Visited
            </span>
          </div>

          <div className="inline-flex overflow-hidden rounded-lg border border-[#e5e7eb] bg-[#f8fafc] p-0.5 text-[12px] font-semibold">
            <button
              type="button"
              onClick={() => setRegion("world")}
              className={cn(
                "rounded-md px-3 py-1 transition",
                region === "world"
                  ? "bg-white text-[#111827] shadow-sm"
                  : "text-[#6b7280] hover:text-[#111827]"
              )}
            >
              World
            </button>
            <button
              type="button"
              onClick={() => setRegion("india")}
              className={cn(
                "rounded-md px-3 py-1 transition",
                region === "india"
                  ? "bg-white text-[#111827] shadow-sm"
                  : "text-[#6b7280] hover:text-[#111827]"
              )}
            >
              India
            </button>
          </div>
        </div>
      </div>

      <div
        ref={containerRef}
        className="h-[340px] w-full overflow-hidden rounded-lg border border-[#e2e8f0] bg-[#f1f5f9] sm:h-[400px]"
        aria-label="Interactive live visitor map"
      />
    </div>
  );
}
