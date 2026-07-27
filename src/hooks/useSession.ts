"use client";

import { useEffect, useState } from "react";

import { decodeJWT } from "@/helper/decrypt";
import { getCookie } from "@/helper/getCookie";

export interface Session {
  token: string;
  userId: number;
  role: string;
}

/**
 * Reads the auth cookie once on mount. Replaces the copy-pasted
 * getCookie + decodeJWT + sessionStorage block that every dashboard page had.
 *
 * `null` means "not resolved yet"; use `ready` to tell that apart from
 * "no session".
 */
export function useSession(): { session: Session | null; ready: boolean } {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const token = getCookie("authToken");
    const decoded = token ? decodeJWT(token) : null;
    const userId = Number(decoded?.user_id);

    if (token && userId) {
      setSession({ token, userId, role: decoded?.role ?? "client" });
    }
    setReady(true);
  }, []);

  return { session, ready };
}
