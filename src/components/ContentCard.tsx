"use client";

import { motion } from "framer-motion";
import { Star, GripVertical } from "lucide-react";
import clsx from "clsx";
import { ContentItem } from "@/types";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleFavorite } from "@/store/contentSlice";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const SOURCE_COLOR: Record<ContentItem["source"], string> = {
  news: "bg-wire-amber",
  recommendation: "bg-wire-teal",
  social: "bg-wire-rose",
};

function timeAgo(iso: string) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

interface Props {
  item: ContentItem;
  draggable?: boolean;
}

export default function ContentCard({ item, draggable }: Props) {
  const dispatch = useAppDispatch();
  const isFavorite = useAppSelector((s) => s.content.favoriteIds.includes(item.id));

  const sortable = useSortable({ id: item.id, disabled: !draggable });
  const style = draggable
    ? { transform: CSS.Transform.toString(sortable.transform), transition: sortable.transition }
    : undefined;

  return (
    <motion.article
      ref={draggable ? sortable.setNodeRef : undefined}
      style={style}
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: sortable.isDragging ? 0.5 : 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="group relative flex gap-3 bg-[var(--surface)] rounded-lg shadow-card overflow-hidden border border-[var(--border)] hover:-translate-y-0.5 hover:shadow-lg transition-transform"
    >
      <span className={clsx("w-1 shrink-0", SOURCE_COLOR[item.source])} />
      <div className="flex-1 flex flex-col gap-2 py-4 pr-4">
        <div className="flex items-center justify-between gap-2">
          <span className="dispatch-tag">{item.category}</span>
          {draggable && (
            <button
              {...sortable.attributes}
              {...sortable.listeners}
              className="cursor-grab active:cursor-grabbing text-paper-300 opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Drag to reorder"
            >
              <GripVertical size={14} />
            </button>
          )}
        </div>

        <h3 className="font-display text-base leading-snug">{item.title}</h3>
        <p className="text-sm text-paper-300 line-clamp-2">{item.description}</p>

        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-xs font-mono text-paper-300">
            {item.author} · {timeAgo(item.publishedAt)}
          </span>
          <div className="flex items-center gap-3">
            <button
              onClick={() => dispatch(toggleFavorite(item.id))}
              aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
              aria-pressed={isFavorite}
            >
              <Star
                size={16}
                className={isFavorite ? "fill-wire-amber text-wire-amber" : "text-paper-300"}
              />
            </button>
            <button className="text-xs font-medium px-3 py-1.5 rounded-md bg-[var(--surface-2)] hover:bg-wire-amber hover:text-ink-950 transition-colors">
              {item.ctaLabel}
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
