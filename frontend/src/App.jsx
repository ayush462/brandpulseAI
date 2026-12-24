import { Routes, Route } from "react-router";

import { MotionConfig } from "motion/react";

import LandingPage from "@/pages/LandingPage";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">

      <Routes>

        <Route path="/" element={<LandingPage />} />

        <Route
          path="/login"
          element={<div className="p-10">Login coming next</div>}
        />

        <Route
          path="/register"
          element={<div className="p-10">Registration coming next</div>}
        />

      </Routes>

    </MotionConfig>
  );
}