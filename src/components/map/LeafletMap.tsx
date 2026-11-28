"use client";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";
import type { MapPin } from "./pins";

/**
 * Demonstration map — OpenStreetMap tiles (muted via CSS), no API key required.
 * Swap the tile layer for a commercial provider in production.
 */
export default function LeafletMap({
  pins,
  activeId,
  onSelect,
  center,
  zoom,
  interactive = true,
  className = "",
}: {
  pins: MapPin[];
  activeId?: string | null;
  onSelect?: (id: string) => void;
  center?: { lat: number; lng: number };
  zoom?: number;
  interactive?: boolean;
  className?: string;
}) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const layer = useRef<L.LayerGroup | null>(null);
  const markers = useRef<Record<string, HTMLElement>>({});

  useEffect(() => {
    if (!el.current || map.current) return;
    map.current = L.map(el.current, {
      zoomControl: interactive,
      scrollWheelZoom: false,
      dragging: interactive,
      attributionControl: true,
    });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map.current);
    layer.current = L.layerGroup().addTo(map.current);
    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, [interactive]);

  useEffect(() => {
    const m = map.current;
    const g = layer.current;
    if (!m || !g) return;
    g.clearLayers();
    markers.current = {};
    pins.forEach((p) => {
      if (p.approximate) {
        L.circle([p.lat, p.lng], {
          radius: 1400,
          color: "#a18d6c",
          weight: 1,
          fillColor: "#a18d6c",
          fillOpacity: 0.15,
        }).addTo(g);
      }
      const icon = L.divIcon({
        className: "",
        html: `<div class="sp-marker" data-id="${p.id}">${p.label}</div>`,
        iconSize: [0, 0],
      });
      const mk = L.marker([p.lat, p.lng], { icon, title: p.title, keyboard: true }).addTo(g);
      mk.on("click", () => {
        onSelect?.(p.id);
        if (p.href) window.location.assign(p.href);
      });
      const node = mk.getElement()?.querySelector(".sp-marker") as HTMLElement | null;
      if (node) markers.current[p.id] = node;
    });
    if (center) {
      m.setView([center.lat, center.lng], zoom ?? 12);
    } else if (pins.length) {
      const b = L.latLngBounds(pins.map((p) => [p.lat, p.lng] as [number, number]));
      m.fitBounds(b, { padding: [60, 60], maxZoom: 13 });
    } else {
      m.setView([30, -30], 3);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pins, center?.lat, center?.lng, zoom]);

  useEffect(() => {
    Object.entries(markers.current).forEach(([id, node]) => {
      node.classList.toggle("is-active", id === activeId);
      if (node.parentElement) node.parentElement.style.zIndex = id === activeId ? "1000" : "";
    });
  }, [activeId, pins]);

  useEffect(() => {
    const ro = new ResizeObserver(() => map.current?.invalidateSize());
    if (el.current) ro.observe(el.current);
    return () => ro.disconnect();
  }, []);

  return <div ref={el} className={`h-full w-full ${className}`} role="region" aria-label="Map" />;
}

