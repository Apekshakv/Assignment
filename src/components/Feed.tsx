"use client";

import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import { Inbox, AlertTriangle } from "lucide-react";
import {
  DndContext,
  DragEndEvent,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { SortableContext, rectSortingStrategy } from "@dnd-kit/sortable";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { loadContent, reorderFeed } from "@/store/contentSlice";
import ContentCard from "./ContentCard";
import Skeleton from "./Skeleton";
import StateNotice from "./StateNotice";

export default function Feed() {
  const dispatch = useAppDispatch();
  const { items, order, status, error, page, hasMore, searchQuery } = useAppSelector((s) => s.content);
  const preferences = useAppSelector((s) => s.preferences);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  const loadPage = useCallback(
    (nextPage: number) => {
      dispatch(
        loadContent({
          categories: preferences.categories,
          sources: preferences.sources,
          query: searchQuery || undefined,
          page: nextPage,
        })
      );
    },
    [dispatch, preferences.categories, preferences.sources, searchQuery]
  );

  useEffect(() => {
    if (page === 0) loadPage(1);
  }, [page, loadPage]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && status !== "loading" && hasMore && page > 0) {
          loadPage(page + 1);
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [status, hasMore, page, loadPage]);

  const orderedItems = order
    .map((id) => items.find((i) => i.id === id))
    .filter((i): i is NonNullable<typeof i> => Boolean(i));

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    dispatch(reorderFeed({ activeId: String(active.id), overId: String(over.id) }));
  }

  if (status === "failed" && orderedItems.length === 0) {
    return (
      <StateNotice
        icon={AlertTriangle}
        title="Couldn't load your feed"
        description={error ?? "Something went wrong reaching the content service. Try again in a moment."}
      />
    );
  }

  if (status === "succeeded" && orderedItems.length === 0) {
    return (
      <StateNotice
        icon={Inbox}
        title="Nothing here yet"
        description="Try widening your preferences or clearing the search to see more dispatches."
      />
    );
  }

  return (
    <div>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={orderedItems.map((i) => i.id)} strategy={rectSortingStrategy}>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            <AnimatePresence initial={false}>
              {orderedItems.map((item) => (
                <ContentCard key={item.id} item={item} draggable />
              ))}
            </AnimatePresence>
          </div>
        </SortableContext>
      </DndContext>

      {status === "loading" && <div className="mt-4"><Skeleton count={3} /></div>}
      <div ref={sentinelRef} className="h-4" />
      {!hasMore && orderedItems.length > 0 && (
        <p className="text-center text-xs font-mono text-paper-300 py-8">— end of dispatch —</p>
      )}
    </div>
  );
}
