import React from "react";
import DrawerMenu from "./Menu";
import { Button, Drawer } from "@heroui/react";
import { Link, useNavigate } from "react-router-dom";
import {
  Menu,
  Bell,
  Gamepad2,
  Home,
  Search,
  Settings,
  User,
  Mail,
} from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();


  
  return (
    <nav className="sticky top-0 z-50 w-full px-4 pt-4">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl border border-indigo-400/20 bg-black/30 backdrop-blur-2xl shadow-2xl">
          <div className="absolute top-0 left-0 w-40 h-40 bg-indigo-500/10 blur-3xl rounded-full" />
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-violet-500/10 blur-3xl rounded-full" />

          <div className="relative flex items-center justify-between px-5 py-4 md:px-8">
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

            <div className="hidden md:flex items-center gap-3">
              <button className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-indigo-500/10 hover:border-indigo-400/20 transition">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-400 rounded-full" />
              </button>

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