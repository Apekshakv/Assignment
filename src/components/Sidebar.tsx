"use client";

import { Rss, TrendingUp, Star, Settings } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setActiveSection, setSettingsOpen, DashboardSection } from "@/store/uiSlice";
import clsx from "clsx";

const NAV: { key: DashboardSection; label: string; icon: typeof Rss }[] = [
  { key: "feed", label: "Feed", icon: Rss },
  { key: "trending", label: "Trending", icon: TrendingUp },
  { key: "favorites", label: "Favorites", icon: Star },
];

export default function Sidebar() {
  const dispatch = useAppDispatch();
  const active = useAppSelector((s) => s.ui.activeSection);

  return (
    <aside className="hidden md:flex md:flex-col w-56 shrink-0 border-r border-[var(--border)] px-4 py-6 gap-6">
      <div className="flex items-center gap-2 px-2">
        <span className="w-2 h-2 rounded-full bg-wire-amber" />
        <span className="font-display text-lg tracking-tight">Wire Desk</span>
      </div>

      <nav className="flex flex-col gap-1">
        {NAV.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => dispatch(setActiveSection(key))}
            className={clsx(
              "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
              active === key
                ? "bg-[var(--surface-2)] text-wire-amber font-medium"
                : "text-paper-300 hover:bg-[var(--surface-2)] hover:text-[var(--foreground)]"
            )}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </nav>

      <button
        onClick={() => dispatch(setSettingsOpen(true))}
        className="mt-auto flex items-center gap-3 px-3 py-2 rounded-md text-sm text-paper-300 hover:bg-[var(--surface-2)] hover:text-[var(--foreground)] transition-colors"
      >
        <Settings size={16} />
        Preferences
      </button>
    </aside>
  );
}
