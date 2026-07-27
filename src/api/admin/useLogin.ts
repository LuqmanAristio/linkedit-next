// hooks/useLogin.ts
import { useState } from "react";
import { serialize } from "cookie";
import { useRouter } from "next/navigation";
import { decodeJWT } from "@/helper/decrypt";

interface LoginResult {
  success: boolean;
  status: number;
  message: string;
  token?: string;
}

interface UseLoginResponse {
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<LoginResult>;
}

const useLogin = (): UseLoginResponse => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const login = async (
    email: string,
    password: string
  ): Promise<LoginResult> => {
    setError(null);
    setLoading(true);

    if (!email || !password) {
      const message = "Please fill in both email and password.";
      setError(message);
      setLoading(false);
      return { success: false, status: 400, message };
    }

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        }
      );

      const status = response.status;

      if (status === 404) {
        const message = "User not found.";
        setError(message);
        setLoading(false);
        return { success: false, status, message };
      }

      if (!response.ok) {
        const message = "Invalid email or password.";
        setError(message);
        setLoading(false);
        return { success: false, status, message };
      }

      const data = (await response.json().catch(() => null)) as {
        token?: string;
      } | null;

      if (data?.token) {
        setAuthTokenCookie(data.token);
        const decoded = decodeJWT(data.token);

        // decodeJWT returns null for a malformed token.
        if (decoded?.role === "admin") {
          router.push("/admin");
        } else {
          router.push("/dashboard");
        }

        // Deliberately leaves loading set: the button stays busy until the
        // route actually changes, instead of going idle during the push.
        return {
          success: true,
          status: 200,
          message: "Login success",
          token: data.token,
        };
      } else {
        const message = "Login failed, no token received.";
        setError(message);
        setLoading(false);
        return { success: false, status: 500, message };
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "An unknown error occurred.";
      setError(message);
      setLoading(false);
      return { success: false, status: 500, message };
    }
  };

  // Function to set the JWT token in a cookie
  const setAuthTokenCookie = (token: string) => {
    const cookie = serialize("authToken", token, {
      httpOnly: false, // Ensure the cookie is only accessible via HTTP requests, not JavaScript
      secure: process.env.NODE_ENV === "production", // Only use secure cookies in production (HTTPS)
      maxAge: 60 * 60 * 24, // Cookie valid for 1 day
      path: "/", // Available throughout the app
    });
    document.cookie = cookie;
  };

  return { loading, error, login };
};

export default useLogin;
