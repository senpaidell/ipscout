import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const TILE_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const PIN = L.divIcon({ className: "map-pin", html: '<span class="map-pin-dot"></span>', iconSize: [28, 28], iconAnchor: [14, 28], popupAnchor: [0, -28] });

// Popup text
function buildPopup(label) {
  const text = document.createElement("span");
  text.textContent = label;
  return text;
}

// Location map
export default function IpMap({ latitude, longitude, label }) {
  const mapRef = useRef(null);

  useEffect(() => {
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const map = L.map(mapRef.current, { scrollWheelZoom: true }).setView([latitude, longitude], 3);
    L.tileLayer(TILE_URL, { attribution: ATTRIBUTION, maxZoom: 19 }).addTo(map);
    L.marker([latitude, longitude], { icon: PIN }).addTo(map).bindPopup(buildPopup(label)).openPopup();
    map.flyTo([latitude, longitude], 11, { animate: !isReduced, duration: 1.5 });
    return () => map.remove();
  }, [latitude, longitude, label]);

  return <div className="ip-map" ref={mapRef} role="img" aria-label={"Map pinpointing " + label} />;
}
