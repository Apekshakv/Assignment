export default function Skeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          data-testid="skeleton-card"
          className="h-40 rounded-lg bg-[var(--surface-2)] animate-pulse"
        />
      ))}
    </div>
  );
}
