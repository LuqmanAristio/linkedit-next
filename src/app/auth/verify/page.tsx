// app/auth/verify/page.tsx
import Verify from "@/components/auth/verify";
import { Suspense } from "react";

export default function VerifyPage() {
  return (
    <Suspense>
      <Verify />
    </Suspense>
  );
}
