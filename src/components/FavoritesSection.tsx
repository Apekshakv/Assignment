"use client";

import { Star } from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import ContentCard from "./ContentCard";
import StateNotice from "./StateNotice";

export default function FavoritesSection() {
  const items = useAppSelector((s) => s.content.items);
  const favoriteIds = useAppSelector((s) => s.content.favoriteIds);
  const favorites = items.filter((i) => favoriteIds.includes(i.id));

  if (favorites.length === 0) {
    return (
      <StateNotice
        icon={Star}
        title="No favorites yet"
        description="Tap the star on any card in your feed to pin it here for quick access."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {favorites.map((item) => (
        <ContentCard key={item.id} item={item} />
      ))}
    </div>
  );
}
