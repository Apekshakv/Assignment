"use client";

import Sidebar from "./Sidebar";
import Header from "./Header";
import Feed from "./Feed";
import TrendingSection from "./TrendingSection";
import FavoritesSection from "./FavoritesSection";
import SettingsPanel from "./SettingsPanel";
import { useAppSelector } from "@/store/hooks";

export default function DashboardShell() {
  const activeSection = useAppSelector((s) => s.ui.activeSection);

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 px-6 py-6 overflow-y-auto scrollbar-thin">
          {activeSection === "feed" && <Feed />}
          {activeSection === "trending" && <TrendingSection />}
          {activeSection === "favorites" && <FavoritesSection />}
        </main>
      </div>
      <SettingsPanel />
    </div>
  );
}
