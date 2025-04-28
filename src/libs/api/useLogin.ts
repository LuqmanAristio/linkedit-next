// hooks/useLogin.ts
import { useState } from "react";
import { serialize } from "cookie";
import { useRouter } from "next/navigation";

interface UseLoginResponse {
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
}

const useLogin = (): UseLoginResponse => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter(); // ➡️ Inisialisasi router

  const login = async (email: string, password: string) => {
    setError(null);
    setLoading(true);

    if (!email || !password) {
      setError("Please fill in both email and password.");
      setLoading(false);
      return;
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

      if (!response.ok) {
        throw new Error("Invalid email or password.");
      }

      const data = await response.json(); // Assuming the response contains a token

      if (data.token) {
        // Store the token in cookies
        setAuthTokenCookie(data.token);

        // Optionally: decode JWT to get user info if needed
        const decodedToken = decodeJWT(data.token);
        console.log("Login successful", decodedToken);

        router.push("/dashboard");
      } else {
        setError("Login failed, no token received.");
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Function to set the JWT token in a cookie
  const setAuthTokenCookie = (token: string) => {
    const cookie = serialize("authToken", token, {
      httpOnly: true, // Ensure the cookie is only accessible via HTTP requests, not JavaScript
      secure: process.env.NODE_ENV === "production", // Only use secure cookies in production (HTTPS)
      maxAge: 60 * 60 * 24, // Cookie valid for 1 day
      path: "/", // Available throughout the app
    });
    document.cookie = cookie;
  };

  // Function to decode the JWT token (optional, if you want to extract user data from the token)
  const decodeJWT = (token: string) => {
    try {
      const base64Url = token.split(".")[1];
      const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split("")
          .map(function (c) {
            return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
          })
          .join("")
      );

      return JSON.parse(jsonPayload);
    } catch (e) {
      console.error("Error decoding JWT", e);
      return null;
    }
  };

  return { loading, error, login };
};

export default useLogin;
