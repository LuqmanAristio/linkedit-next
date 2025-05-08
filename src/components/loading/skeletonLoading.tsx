import { Skeleton } from "../ui/skeleton";

export function SkeletonTable({ rows = 1 }: { rows?: number }) {
  return (
    <div className="space-y-2 animate-pulse">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i}>
          <Skeleton className="h-14 mb-2" />
          <Skeleton className="h-14 mb-2" />
          <Skeleton className="h-14 mb-2" />
          <Skeleton className="h-14 mb-2" />
          <Skeleton className="h-14 mb-2" />
        </div>
      ))}
    </div>
  );
}

export function SkeletonAnalytic({ rows = 1 }: { rows?: number }) {
  return (
    <div className="space-y-2 animate-pulse h-full">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i}>
          <Skeleton className="h-60 w-full mb-2" />
        </div>
      ))}
    </div>
  );
}
