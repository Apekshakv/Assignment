"use client";

import { TrendingUp } from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import ContentCard from "./ContentCard";
import StateNotice from "./StateNotice";

export default function TrendingSection() {
  const items = useAppSelector((s) => s.content.items);
  const trending = [...items].sort((a, b) => b.trendingScore - a.trendingScore).slice(0, 12);

  if (trending.length === 0) {
    return (
      <StateNotice
        icon={TrendingUp}
        title="No trends yet"
        description="Visit the Feed section first to pull in dispatches, then trending items will surface here."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {trending.map((item) => (
        <ContentCard key={item.id} item={item} />
      ))}
    </div>
  );
}
