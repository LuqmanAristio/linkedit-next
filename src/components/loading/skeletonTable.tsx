export function SkeletonTable({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-2 animate-pulse">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-14 bg-gray-200 rounded w-full" />
      ))}
    </div>
  );
}

export function SkeletonAnalytic({ rows = 1 }: { rows?: number }) {
    return (
      <div className="space-y-2 animate-pulse h-full">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="bg-gray-200 rounded h-full w-full" />
        ))}
      </div>
    );
  }
  