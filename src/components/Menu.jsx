import React from "react";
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
export default function DrawerMenu() {
        const navItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Search, label: "Search", path: "/search" },
    { icon: Bell, label: "Notifications", path: "/notifications" },
    { icon: Mail, label: "Messages", path: "/messages" },
    { icon: User, label: "Profile", path: "/profile" },
    { icon: Settings, label: "Settings", path: "/settings" },
  ];
    return (
   
              <Drawer >
                <Button className="bg-indigo-500 hover:bg-indigo-400 rounded-lg text-white">
                  Menu
                  <Menu />
                </Button>
          
                <Drawer.Backdrop className="bg-black/50 backdrop-blur-md bg">
                  <Drawer.Content
                    placement="left"
                    className="bg-black/30 bg-indigo-500/10 backdrop-blur-2xl border-r border-indigo-400/20 shadow-2xl"
                  >
                     <Drawer.Dialog className="bg-indigo-950 text-white">
                      <Drawer.CloseTrigger className="text-indigo-600 hover:bg-indigo-500/10 rounded-xl" />
          
                      <Drawer.Header className="border-b border-indigo-400/20">
                        <Drawer.Heading className="text-white font-bold mb-4">
                          Menu
                        </Drawer.Heading>
                      </Drawer.Header>
          
                      <Drawer.Body className="py-4">
                        <nav className="flex flex-col gap-2">
                          {navItems.map((item) => (
                            <button
                              key={item.label}
                              type="button"
                              onClick={() => navigate(item.path)}
                              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-gray-300 hover:text-white hover:bg-indigo-500/15 border border-transparent hover:border-indigo-400/20 transition-all duration-300"
                            >
                              <item.icon className="size-5 text-indigo-400" />
                              {item.label}
                            </button>
                          ))}
                        </nav>
                      </Drawer.Body>
                    </Drawer.Dialog>
                  </Drawer.Content>
                </Drawer.Backdrop>
              </Drawer>
            
    )
}