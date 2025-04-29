import { ReactNode } from "react";

export function HeaderDashboard({ children }: { children?: ReactNode }) {
  return (
    <div className="w-full min-h-20 bg-[oklch(0.985_0_0)] rounded-xl border-[1px] flex items-center px-4">
      {children}
    </div>
  );
}
