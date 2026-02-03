import React from "react";
import { Routes, Route } from "react-router-dom";
import LoginView from "../Login/loginView";
import ForgotPasswordView from "../forgot-password/forgotPasswordView"
import { MapView } from "../map-view/mapView";

export const AppRouter: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<LoginView />} />
      <Route path="/map" element={<MapView />} />
      <Route path="/forgotpassword" element={<ForgotPasswordView/>} />
      </Routes>
  );
};
