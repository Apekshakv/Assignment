"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import clsx from "clsx";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setSettingsOpen } from "@/store/uiSlice";
import { toggleCategory, toggleSource } from "@/store/preferencesSlice";
import { resetFeed } from "@/store/contentSlice";
import { ContentCategory, ContentSource } from "@/types";

const CATEGORIES: ContentCategory[] = ["technology", "sports", "finance", "entertainment", "science", "health"];
const SOURCES: { key: ContentSource; label: string }[] = [
  { key: "news", label: "News" },
  { key: "recommendation", label: "Recommendations" },
  { key: "social", label: "Social posts" },
];

export default function SettingsPanel() {
  const dispatch = useAppDispatch();
  const open = useAppSelector((s) => s.ui.settingsOpen);
  const preferences = useAppSelector((s) => s.preferences);

  function close() {
    dispatch(setSettingsOpen(false));
    dispatch(resetFeed());
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40"
            onClick={close}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
            className="fixed right-0 top-0 h-full w-full max-w-sm bg-[var(--surface)] z-50 p-6 overflow-y-auto scrollbar-thin"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl">Preferences</h2>
              <button onClick={close} aria-label="Close preferences">
                <X size={18} />
              </button>
            </div>

            <div className="mb-8">
              <h3 className="dispatch-tag mb-3 w-fit">Categories</h3>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((category) => {
                  const active = preferences.categories.includes(category);
                  return (
                    <button
                      key={category}
                      onClick={() => dispatch(toggleCategory(category))}
                      className={clsx(
                        "px-3 py-1.5 rounded-full text-sm border transition-colors capitalize",
                        active
                          ? "bg-wire-amber text-ink-950 border-wire-amber"
                          : "border-[var(--border)] text-paper-300 hover:border-wire-amber"
                      )}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="dispatch-tag mb-3 w-fit">Sources</h3>
              <div className="flex flex-col gap-2">
                {SOURCES.map(({ key, label }) => {
                  const active = preferences.sources.includes(key);
                  return (
                    <label
                      key={key}
                      className="flex items-center justify-between px-3 py-2 rounded-md bg-[var(--surface-2)] cursor-pointer"
                    >
                      <span className="text-sm">{label}</span>
                      <input
                        type="checkbox"
                        checked={active}
                        onChange={() => dispatch(toggleSource(key))}
                        className="accent-wire-amber"
                      />
                    </label>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
