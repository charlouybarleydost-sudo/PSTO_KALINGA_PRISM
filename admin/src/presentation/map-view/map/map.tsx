import {
  MapContainer,
  TileLayer,
  Marker,
  ZoomControl,
  useMap,
  useMapEvents,
  Polyline,
} from "react-leaflet";
import { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import type { MapProps } from "./mapContract";
import type { ProjectLocation } from "../mapViewContract";

import { getIconDescriptor } from "./mapViewModel";
import { createLeafletIcon } from "./mapIconAdapter";

/* ---------- MAP CONTROLLER (FLY TO SELECTED PROJECT) ---------- */
const MapController = ({ selectedProject }: { selectedProject: ProjectLocation | null }) => {
  const map = useMap();

  useEffect(() => {
    if (!selectedProject) return;

    map.flyTo([selectedProject.latitude, selectedProject.longitude], 16, { duration: 1.5 });
  }, [selectedProject, map]);

  return null;
};

/* ---------- CLICK + LONG CLICK HANDLER ---------- */
interface MapClickHandlerProps {
  onMapClick?: () => void;
  onLongClick?: (lat: number, lng: number) => void;
}
const MapClickHandler = ({ onMapClick, onLongClick }: MapClickHandlerProps) => {
  let timeout: number | null = null;

  useMapEvents({
    mousedown(e) {
      const target = e.originalEvent.target as HTMLElement;
      if (!target.classList.contains("leaflet-container")) return;

      // Start long-click timer (500ms)
      timeout = window.setTimeout(() => {
        if (onLongClick) onLongClick(e.latlng.lat, e.latlng.lng);
      }, 500);
    },
    mouseup(e) {
      if (timeout) {
        clearTimeout(timeout);
        timeout = null;

        // Normal click (short press)
        if (onMapClick) {
          const target = e.originalEvent.target as HTMLElement;
          if (target.classList.contains("leaflet-container")) onMapClick();
        }
      }
    },
 
  });

  return null;
};

/* ---------- KALINGA BOUNDARY ---------- */
const kalingaBoundary: [number, number][] = [
  [17.9, 121.0],
  [18.0, 121.3],
  [17.9, 121.6],
  [17.6, 121.7],
  [17.3, 121.5],
  [17.2, 121.2],
  [17.3, 121.0],
  [17.6, 120.9],
  [17.9, 121.0],
];

/* ---------- MAIN MAP COMPONENT ---------- */
export function Map({
  projects,
  selectedProject,
  center,
  zoom,
  onSelectProject,
  onResetSelection,
  onLongClick,
  viewMode,
}: MapProps & { onLongClick?: (lat: number, lng: number) => void }) {
  return (
    <div className="h-full w-full">
      <MapContainer center={center} zoom={zoom} zoomControl={false} className="h-full w-full">
        {/* Controllers */}
        <MapController selectedProject={selectedProject} />
        <MapClickHandler onMapClick={onResetSelection} onLongClick={onLongClick} />
        <ZoomControl position="bottomright" />

        {/* Tile Layer */}
        <TileLayer
          url={`https://api.maptiler.com/maps/streets/{z}/{x}/{y}.png?key=${import.meta.env.VITE_MAPTILER_API_KEY}`}
        />

        {/* Province Boundary */}
        <Polyline
          positions={kalingaBoundary}
          pathOptions={{
            color: "#2563eb",
            weight: 3,
            opacity: 0.8,
            dashArray: "10, 10",
            lineCap: "round",
            lineJoin: "round",
          }}
        />

        {/* Project Markers */}
        {projects.map((project) => {
          const descriptor = getIconDescriptor(project, viewMode);
          const leafletIcon = createLeafletIcon(descriptor);

          return (
            <Marker
              key={project.proj_id}
              position={[project.latitude, project.longitude]}
              icon={leafletIcon}
              eventHandlers={{
                click: (e) => {
                  L.DomEvent.stopPropagation(e.originalEvent);
                  onSelectProject(project);
                },
              }}
            />
          );
        })}
      </MapContainer>
    </div>
  );
}
