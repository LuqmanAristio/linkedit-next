import { ReactNode } from "react";

interface CardDashboardProps {
  children?: ReactNode;
  className?: string;
}

export function CardDashboard({ children, className }: CardDashboardProps) {
  return (
    <div className={`w-full min-h-20 bg-[oklch(0.985_0_0)] rounded-xl border-[1px] flex flex-col px-8 py-8 ${className}`}>
      {children}
    </div>
  );
}
