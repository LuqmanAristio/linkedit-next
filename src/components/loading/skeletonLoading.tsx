import { Skeleton } from "@/components/ui/skeleton";

export function SkeletonTable({ rows = 5 }: { rows?: number }) {
  return (
    <div className="flex flex-col gap-2">
      {Array.from({ length: rows }).map((_, index) => (
        <Skeleton key={index} className="h-12 w-full" />
      ))}
    </div>
  );
}

export function SkeletonAnalytic() {
  return <Skeleton className="h-64 w-full" />;
}

export function SkeletonStatCards({ count = 4 }: { count?: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <Skeleton key={index} className="h-28 w-full rounded-xl" />
      ))}
    </div>
  );
}

export function SkeletonProfileEditor() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3 border-b pb-3">
        <Skeleton className="size-9 rounded-lg" />
        <div className="flex-1">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="mt-1.5 h-3 w-40" />
        </div>
        <Skeleton className="h-9 w-20 rounded-lg" />
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="flex flex-col gap-5">
          <Skeleton className="h-9 w-56 rounded-lg" />
          <div className="rounded-xl border p-5">
            <div className="flex items-center gap-4">
              <Skeleton className="size-20 rounded-full" />
              <div className="flex-1">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="mt-2 h-3 w-44" />
              </div>
            </div>
            <Skeleton className="mt-5 h-10 w-full" />
            <Skeleton className="mt-4 h-20 w-full" />
          </div>
          <div className="rounded-xl border p-5">
            <Skeleton className="h-4 w-24" />
            <div className="mt-4 flex flex-col gap-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton key={index} className="h-16 w-full rounded-xl" />
              ))}
            </div>
          </div>
        </div>
        <Skeleton className="hidden h-[620px] w-[300px] rounded-[2.75rem] lg:block" />
      </div>
    </div>
  );
}

export function SkeletonSettings() {
  return (
    <div className="mx-auto w-full max-w-xl rounded-xl border p-6">
      <div className="flex flex-col items-center gap-3">
        <Skeleton className="size-24 rounded-full" />
        <Skeleton className="h-3 w-40" />
      </div>
      <div className="mt-8 flex flex-col gap-5">
        <div>
          <Skeleton className="h-3 w-16" />
          <Skeleton className="mt-2 h-10 w-full" />
        </div>
        <div>
          <Skeleton className="h-3 w-16" />
          <Skeleton className="mt-2 h-10 w-full" />
        </div>
        <Skeleton className="h-10 w-full" />
      </div>
    </div>
  );
}

export function SkeletonCardProfile() {
  return (
    <div className="rounded-xl border p-5">
      <div className="flex items-center gap-3">
        <Skeleton className="size-12 rounded-full" />
        <div className="flex-1">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="mt-1.5 h-3 w-20" />
        </div>
      </div>
      <Skeleton className="mt-4 h-3 w-full" />
      <Skeleton className="mt-2 h-3 w-2/3" />
      <Skeleton className="mt-5 h-9 w-full rounded-lg" />
    </div>
  );
}

export function SkeletonPublicProfile() {
  return (
    <div className="mx-auto flex w-full max-w-lg flex-col items-center px-5 pt-14 pb-16">
      <Skeleton className="size-32 rounded-full" />
      <Skeleton className="mt-4 h-4 w-28" />
      <Skeleton className="mt-3 h-7 w-48" />
      <Skeleton className="mt-2 h-4 w-64" />
      <div className="mt-8 flex w-full flex-col gap-3">
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton key={index} className="h-16 w-full rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
