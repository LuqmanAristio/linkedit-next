import { Card, CardHeader, CardContent } from "../ui/card";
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

export function SkeletonSettings() {
  return (
    <Card className="w-2/5 mx-auto p-6 bg-[oklch(0.985_0_0)]">
      <div className="flex flex-col gap-6 mt-7 mb-10">
        <div className="flex flex-col items-center gap-2">
          <Skeleton className="h-36 w-36 rounded-full" />
          <Skeleton className="h-4 w-32" />
        </div>
        <div className="w-2/5 mx-auto">
          <Skeleton className="h-4 w-20 mb-2" /> {/* Label */}
          <Skeleton className="h-10 w-full" /> {/* Input */}
        </div>

        <div className="w-2/5 mx-auto">
          <Skeleton className="h-4 w-20 mb-2" /> {/* Label */}
          <Skeleton className="h-10 w-full" /> {/* Input */}
        </div>

        <Skeleton className="h-8 mx-auto w-2/5" />
      </div>
    </Card>
  );
}

export function SkeletonCardProfile() {
  return (
    <Card className="w-[24%] sm:w-[48%] md:w-[32%] lg:w-[30%] xl:w-[23%] shadow-md gap-0">
      <div className="flex items-center px-4">
        <Skeleton className="rounded-full w-12 h-12" />
        <div className="ml-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-20 mt-1" />
        </div>
      </div>
      <div className="px-4 mt-7">
        <Skeleton className="h-5 w-full mb-2" />
        <Skeleton className="h-8 w-full mb-2" />
      </div>
      <div className="w-full px-4 flex justify-end gap-2 mt-5">
        <Skeleton className="h-9 w-16 rounded-md" />
        <Skeleton className="h-9 w-18 rounded-md" />
      </div>
    </Card>
  );
}

export function SkeletonPublicProfile() {
  return (
    <Card className="text-center rounded-none h-full shadow-none flex flex-col justify-start relative border-none">
      <CardHeader className="mt-10">
        <Skeleton className="w-[150px] h-[150px] rounded-full mx-auto" />
        <Skeleton className="w-1/2 h-4 mx-auto" />
        <Skeleton className="w-1/2 h-4 mx-auto mt-4" />
        <Skeleton className="w-1/2 h-4 mx-auto" />
      </CardHeader>
      <CardContent className="mb-20">
      <div className="space-y-2 flex lg:w-2/5 w-full mx-auto items-center justify-center flex-col">
        <Skeleton className="w-full mt-2 h-16" />
        <Skeleton className="w-full mt-2 h-16" />
        <Skeleton className="w-full mt-2 h-16" />
        <Skeleton className="w-full mt-2 h-16" />
        <Skeleton className="w-full mt-2 h-16" />
      </div>
      </CardContent>
    </Card>
  );
}
