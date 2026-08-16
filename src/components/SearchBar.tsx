"use client";

import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { useAppDispatch } from "@/store/hooks";
import { setSearchQuery, resetFeed } from "@/store/contentSlice";

export default function SearchBar() {
  const dispatch = useAppDispatch();
  const [value, setValue] = useState("");
  const debounced = useDebounce(value, 400);

  useEffect(() => {
    dispatch(setSearchQuery(debounced));
    dispatch(resetFeed());
  }, [debounced, dispatch]);

  return (
    <div className="relative flex-1 max-w-md">
      <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-paper-300" />
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search news, picks, posts..."
        aria-label="Search content"
        className="w-full bg-[var(--surface-2)] rounded-md pl-9 pr-3 py-2 text-sm outline-none focus:ring-1 focus:ring-wire-amber placeholder:text-paper-300"
      />
    </div>
  );
}
