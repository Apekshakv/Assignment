"use client";

import { Moon, Sun } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleDarkMode } from "@/store/uiSlice";

export default function DarkModeToggle() {
  const dispatch = useAppDispatch();
  const darkMode = useAppSelector((s) => s.ui.darkMode);

  return (
    <button
      onClick={() => dispatch(toggleDarkMode())}
      aria-label="Toggle dark mode"
      className="w-8 h-8 rounded-full flex items-center justify-center border border-[var(--border)] hover:bg-[var(--surface-2)] transition-colors"
    >
      {darkMode ? <Sun size={14} /> : <Moon size={14} />}
    </button>
  );
}
