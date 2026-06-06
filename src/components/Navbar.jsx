import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Droplets,
  Bell,
  Gamepad2,
} from "lucide-react";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigate = useNavigate();






  return (
    <nav className="sticky top-0 z-50 w-full px-4 pt-4">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl border border-indigo-400/20 bg-black/30 backdrop-blur-2xl shadow-2xl">
          {/* Glow Effects */}
          <div className="absolute top-0 left-0 w-40 h-40 bg-indigo-500/10 blur-3xl rounded-full"></div>
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-violet-500/10 blur-3xl rounded-full"></div>

          <div className="relative flex items-center justify-between px-5 py-4 md:px-8">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="flex items-center justify-center w-11 h-11 rounded-2xl bg-indigo-500/15 border border-indigo-400/20 group-hover:scale-110 transition duration-300">
                <Gamepad2 className="w-6 h-6 text-indigo-400" />
              </div>

              <div className="flex flex-col">
                <span className="text-lg md:text-xl font-bold text-white tracking-tight">
                  Dinzy
                </span>

                <span className="text-xs text-indigo-300/70">
                  play game
                </span>
              </div>
            </Link>

            {/* Desktop Menu */}


            {/* Right Side */}
            <div className="hidden md:flex items-center gap-3">
              {/* Notification */}
              <button className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-indigo-500/10 hover:border-indigo-400/20 transition">
                <Bell className="w-5 h-5" />

                <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-400 rounded-full"></span>
              </button>

              <button className="px-5 py-2.5 rounded-2xl bg-indigo-500 hover:bg-indigo-400 text-white font-semibold shadow-lg shadow-indigo-500/30 transition-all duration-300 hover:scale-105">
                Drink Water
              </button>
            </div>

            {/* Mobile Button */}
            <button
              onClick={() =>
                setIsMobileMenuOpen(!isMobileMenuOpen)
              }
              className="md:hidden flex items-center justify-center w-11 h-11 rounded-2xl bg-white/5 border border-white/10 text-white"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          <div
            className={`md:hidden transition-all duration-500 overflow-hidden ${
              isMobileMenuOpen
                ? "max-h-[500px] opacity-100"
                : "max-h-0 opacity-0"
            }`}
          >
 
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;