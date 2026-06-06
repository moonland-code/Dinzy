import React from "react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./index.css";

import App from "./App.jsx";
import Navbar from "./components/Navbar.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-b from-indigo-950 via-indigo-900 to-indigo-950 text-white relative selection:bg-indigo-500/30">
        
        {/* Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          
          {/* Grid */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(rgba(99,102,241,0.08) 1px, transparent 1px),
                linear-gradient(90deg, rgba(99,102,241,0.08) 1px, transparent 1px)
              `,
              backgroundSize: "40px 40px",
            }}
          />

          {/* Top Glow */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/20 blur-[120px] rounded-full" />

          {/* Bottom Glow */}
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-500/20 blur-[120px] rounded-full" />
        </div>

        {/* Navbar */}
        <div className="fixed top-0 left-0 right-0 z-50">
          <Navbar />
        </div>

        {/* Content */}
        <main className="pt-24 relative z-10">
          <Routes>
            <Route path="/" element={<App />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  </StrictMode>
);