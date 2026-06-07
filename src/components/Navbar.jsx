import React, { useState } from "react";
import DrawerMenu from "./Menu";
import NotificationNav from "./Notification";
import { Link } from "react-router-dom";
import { Bell, Gamepad2 } from "lucide-react";

const Navbar = () => {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <nav className="sticky top-0 z-[99999] w-full px-4 pt-4">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-visible rounded-3xl border border-indigo-400/20 bg-black/30 backdrop-blur-2xl shadow-2xl">
          <div className="absolute top-0 left-0 h-40 w-40 rounded-full bg-indigo-500/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />

          <div className="relative flex items-center justify-between px-5 py-4 md:px-8">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="flex items-center justify-center w-11 h-11 rounded-2xl border border-indigo-400/20 bg-indigo-500/15 transition duration-300 group-hover:scale-110">
                <Gamepad2 className="w-6 h-6 text-indigo-400" />
              </div>

              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-tight text-white md:text-xl">
                  Dinzy
                </span>

                <span className="text-xs text-indigo-300/70">
                  play game
                </span>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-3">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowNotifications((prev) => !prev)}
                  className="relative flex items-center justify-center w-11 h-11 rounded-2xl border border-white/10 bg-white/5 text-gray-300 transition hover:border-indigo-400/20 hover:bg-indigo-500/10 hover:text-white"
                >
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-indigo-400" />
                </button>

                {showNotifications && (
                  <div className="absolute right-0 top-16 z-[999999]">
                    <NotificationNav
                      onClose={() => setShowNotifications(false)}
                    />
                  </div>
                )}
              </div>

              <DrawerMenu />
            </div>

            <div className="md:hidden">
              <DrawerMenu />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;