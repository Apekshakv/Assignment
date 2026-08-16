"use client";

import { useEffect } from "react";
import { useAppSelector } from "@/store/hooks";

export default function DarkModeSync() {
  const darkMode = useAppSelector((s) => s.ui.darkMode);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return null;
}
