export default function ProjectSkeleton() {
  return (
    <div
      className="glass-card overflow-hidden rounded-3xl"
      role="status"
      aria-live="polite"
    >
      <div className="skeleton-shimmer aspect-[16/10] w-full" />
      <div className="flex flex-col gap-3 p-5">
        <div className="skeleton-shimmer h-6 w-2/3 rounded-lg" />
        <div className="skeleton-shimmer h-4 w-full rounded-lg" />
        <div className="skeleton-shimmer h-4 w-4/5 rounded-lg" />
        <div className="mt-2 flex gap-2">
          <div className="skeleton-shimmer h-6 w-16 rounded-full" />
          <div className="skeleton-shimmer h-6 w-16 rounded-full" />
          <div className="skeleton-shimmer h-6 w-16 rounded-full" />
        </div>
        <div className="skeleton-shimmer mt-3 h-5 w-1/2 rounded-lg" />
      </div>
    </div>
  );
}

export function ProjectGridSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <ProjectSkeleton key={index} />
      ))}
    </div>
  );
}
