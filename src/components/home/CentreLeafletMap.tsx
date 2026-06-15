"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Minimal teardrop pin in brand navy with a white inner dot.
// Rendered via L.divIcon so the icon is pure SVG (no .png sprites,
// no broken default-marker fallback).
const PIN_SIZE: [number, number] = [28, 36];
const PIN_ANCHOR: [number, number] = [14, 34];

const PIN_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -34 28 36" width="28" height="36" aria-hidden="true">
  <ellipse cx="0" cy="-1" rx="6" ry="1.6" fill="#000" opacity="0.25"/>
  <path
    d="M 0,-32 c -7.5,0 -13,5.5 -13,13 c 0,9.5 13,21 13,21 c 0,0 13,-11.5 13,-21 c 0,-7.5 -5.5,-13 -13,-13 z"
    fill="#0E2958"
  />
  <circle cx="0" cy="-19" r="4" fill="#ffffff"/>
</svg>
`;

export type CentreLeafletMapProps = {
  latitude: number;
  longitude: number;
  centreName: string;
  zoom?: number;
};

/**
 * Vanilla-Leaflet map driven by useEffect so we own the init/cleanup
 * lifecycle ourselves. This avoids the "Map container is already
 * initialized" error that react-leaflet hits under Next.js Fast Refresh
 * and React StrictMode (the wrapper doesn't tear down between hot
 * reloads, so Leaflet sees `_leaflet_id` already set on the DOM node
 * and throws).
 *
 *   • Carto Positron tiles  → light monochrome, very low visual noise.
 *   • Zoom buttons hidden, scroll-wheel zoom off (so the page scrolls
 *     naturally when the cursor passes over the map). Drag-to-pan
 *     stays enabled.
 *   • Attribution is rendered as a tiny corner pill (legally required
 *     by both OSM ODbL and Carto's terms); styled via index.css.
 */
const CentreLeafletMap = ({
  latitude,
  longitude,
  centreName,
  zoom = 15,
}: CentreLeafletMapProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const map = L.map(node, {
      center: [latitude, longitude],
      zoom,
      zoomControl: false,
      scrollWheelZoom: false,
      attributionControl: true,
    });

    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: ["a", "b", "c", "d"],
        maxZoom: 19,
      }
    ).addTo(map);

    const pinIcon = L.divIcon({
      html: PIN_SVG,
      className: "abha-leaflet-pin",
      iconSize: PIN_SIZE,
      iconAnchor: PIN_ANCHOR,
    });
    L.marker([latitude, longitude], { icon: pinIcon, title: centreName }).addTo(
      map
    );

    return () => {
      // Critical for HMR / StrictMode — wipes Leaflet's state off the DOM
      // node so a subsequent mount can reinitialize cleanly.
      map.remove();
    };
  }, [latitude, longitude, centreName, zoom]);

  // The centre name + full address are rendered immediately below this
  // map in the card body, so the map itself is supplementary visual
  // context. We forward an aria-label for screen readers that pick it
  // up on divs, but skip role="img" (Sonar a11y rule + the map is
  // interactive, not a static image).
  return (
    <div
      ref={containerRef}
      className="absolute inset-0 h-full w-full bg-muted"
      aria-label={`Map of ${centreName}`}
    />
  );
};

export default CentreLeafletMap;
