import React from "react";
import { Routes, Route } from "react-router-dom";
import { LandingPageView } from "../landing-page/landingPageView";
import { MapView } from "../map-view/mapView"; // Import your new MapView

export const AppRouter: React.FC = () => {
  return (
    <Routes>
      {/* Home / Landing Page */}
      <Route path="/" element={<LandingPageView />} />

      {/* Main Map Dashboard */}
      <Route path="/map" element={<MapView />} />
      
      {/* You can add more routes here later, like /analytics or /login */}
    </Routes>
  );
};