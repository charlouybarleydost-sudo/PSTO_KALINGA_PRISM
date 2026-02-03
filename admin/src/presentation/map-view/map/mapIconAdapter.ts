import L from "leaflet";
import type { IconDescriptor } from "./mapViewModel";

export const createLeafletIcon = (
  descriptor: IconDescriptor
) => {
  /* ---------- STATUS DOT ---------- */
  if (descriptor.kind === "status") {
    return L.divIcon({
      className: "custom-status-marker",
      html: `
        <div style="position:relative;width:16px;height:16px;">
          <div style="
            width:16px;
            height:16px;
            border-radius:50%;
            background:${descriptor.color};
            border:2px solid white;
            box-shadow:0 2px 6px rgba(0,0,0,0.2);
          "></div>
          ${
            descriptor.animated
              ? `<div style="
                  position:absolute;
                  inset:0;
                  border-radius:50%;
                  background:${descriptor.color};
                  opacity:0.4;
                  animation:ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;
                "></div>`
              : ""
          }
        </div>
        <style>
          @keyframes ping {
            75%, 100% {
              transform: scale(2);
              opacity: 0;
            }
          }
        </style>
      `,
      iconSize: [16, 16],
      iconAnchor: [8, 8],
    });
  }

  /* ---------- PNG ICON INSIDE CIRCLE ---------- */
  return L.divIcon({
    className: "custom-png-marker",
    html: `
      <div style="
        width:35px;
        height:35px;
        border-radius:50%;
        background:white;
        display:flex;
        align-items:center;
        justify-content:center;
        box-shadow:0 4px 10px rgba(0,0,0,0.25);
        overflow:hidden;
      ">
        <img 
          src="${descriptor.iconUrl}" 
          style="
            width:70%;
            height:70%;
            object-fit:contain;
          "
        />
      </div>
    `,
    iconSize: [30, 30],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20],
  });
};
