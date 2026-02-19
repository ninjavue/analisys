import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FileSearch,
  Activity,
  Lock,
  Megaphone,
  Brain,
  Crosshair,
  ScrollText,
  ShieldCheck,
  FileBarChart,
  Sun,
  Moon,
  LogOut,
} from "lucide-react";
import { clearAuthToken } from "../pages/login";

const menuItems = [
  { to: "/", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/analiysis", icon: FileSearch, label: "Fayl Analiz" },
  { to: "/dynamic", icon: Activity, label: "Dinamik tahlil" },
  { to: "/ransomware", icon: Lock, label: "Ransonware aniqlash" },
  { to: "/adware", icon: Megaphone, label: "Adware aniqlash" },
  { to: "/ai", icon: Brain, label: "Sun'iy intelekt tahlili" },
  { to: "/threat", icon: Crosshair, label: "Tahdidlar razvedkasi" },
  { to: "/log", icon: ScrollText, label: "Log va forensik paneli" },
  { to: "/prevention", icon: ShieldCheck, label: "Oldini olish" },
  { to: "/report", icon: FileBarChart, label: "Hisobot" },
];

const STORAGE_KEY = "mazer-theme-dark";

const MenuItem = ({ to, icon: Icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
        isActive
          ? "bg-[#5e72e4] text-white"
          : "text-[#67748e] hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/10"
      }`
    }
  >
    <Icon className="w-5 h-5 shrink-0" />
    <span className="flex-1">{label}</span>
  </NavLink>
);


const Aside = () => {
  const navigate = useNavigate();
  const [dark, setDark] = useState(() => {
    if (typeof window === "undefined") return false;
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored !== null) return stored === "true";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
      localStorage.setItem(STORAGE_KEY, "true");
    } else {
      root.classList.remove("dark");
      localStorage.setItem(STORAGE_KEY, "false");
    }
  }, [dark]);

  return (
    <aside
      className={`w-[300px] min-h-screen flex flex-col border-r transition-colors ${
        dark ? "bg-[#212529] border-gray-700" : "bg-white border-gray-200"
      }`}
    >
      <div
        className={`p-4 border-b shrink-0 ${
          dark ? "border-gray-700" : "border-gray-200"
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0 logo-title">
            Zararkunanda dasturlarni aniqlash
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <Sun
              className={`w-4 h-4 ${!dark ? "text-gray-600" : "text-gray-400"}`}
            />
            <button
              type="button"
              role="switch"
              aria-checked={dark}
              onClick={() => setDark((d) => !d)}
              className={`relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                dark ? "bg-[#5e72e4]" : "bg-gray-200"
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition translate-y-0.5 ${
                  dark ? "translate-x-4" : "translate-x-0.5"
                }`}
              />
            </button>
            <Moon
              className={`w-4 h-4 ${dark ? "text-gray-300" : "text-gray-400"}`}
            />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3">
        <p
          className={`px-3 mb-2 text-xs font-semibold uppercase tracking-wider ${
            dark ? "text-white" : "text-gray-400"
          }`}
        >
          Menu
        </p>
        <div className="space-y-0.5">
          {menuItems.map(({ to, icon, label }) => (
            <MenuItem key={to} to={to} icon={icon} label={label} />
          ))}
        </div>
      </nav>

      <div
        className={`p-3 border-t shrink-0 ${
          dark ? "border-gray-700" : "border-gray-200"
        }`}
      >
        <button
          type="button"
          onClick={() => {
            clearAuthToken();
            navigate("/login", { replace: true });
          }}
          className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-base font-medium transition-colors text-[#67748e] hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/10"
        >
          <LogOut className="w-5 h-5 shrink-0" />
          <span>Tizimdan chiqish</span>
        </button>
      </div>
    </aside>
  );
};

export default Aside;
