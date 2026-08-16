"use client";

import SearchBar from "./SearchBar";
import DarkModeToggle from "./DarkModeToggle";
import { useAppSelector } from "@/store/hooks";

export default function Header() {
  const activeSection = useAppSelector((s) => s.ui.activeSection);

  const titles: Record<string, string> = {
    feed: "Personalized Feed",
    trending: "Trending Now",
    favorites: "Your Favorites",
  };

  return (
    <header className="flex items-center gap-4 border-b border-[var(--border)] px-6 py-4">
      <div className="flex flex-col">
        <h1 className="font-display text-xl leading-none">{titles[activeSection]}</h1>
        <span className="dispatch-tag mt-1 w-fit">Live edition</span>
      </div>
      <SearchBar />
      <div className="ml-auto flex items-center gap-3">
        <DarkModeToggle />
        <div className="w-8 h-8 rounded-full bg-wire-amber/20 border border-wire-amber/40 flex items-center justify-center text-xs font-mono text-wire-amber">
          RD
        </div>
      </div>
    </header>
  );
}
