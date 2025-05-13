import { Card } from "../ui/card";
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

export function SkeletonProfileSlug() {
  return (
    <Card className="w-full px-6">
      <Skeleton className="rounded-full w-36 h-36 mx-auto" />
      <Skeleton className="h-10 w-1/2 mx-auto mt-2" />
      <Skeleton className="h-10 w-1/2 mx-auto mb-2" />
      <Skeleton className="h-10 w-1/2 mx-auto mb-2" />

      <Skeleton className="h-14 w-1/2 mx-auto mb-2 mt-10" />
      <Skeleton className="h-14 w-1/2 mx-auto mb-2" />

      <Skeleton className="h-10 w-1/6 mx-auto mb-2" />
      {/* <Skeleton className="h-12 w-1/2 mx-auto mb-2" /> */}
    </Card>
  );
}
