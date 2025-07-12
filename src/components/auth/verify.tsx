"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Loader2, XCircle } from "lucide-react";
import { useRouter } from "next/navigation";

const Verify = () => {
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const code = searchParams.get("code");
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState<null | boolean>(null); // null = belum selesai, true = success, false = gagal

  useEffect(() => {
    const verifyCode = async () => {
      if (!code) return;

      setLoading(true);
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/verify?code=${code}`
        );

        if (res.ok) {
          setVerified(true);
        } else {
          setVerified(false);
        }
      } catch (error) {
        console.error("Verification error:", error);
        setVerified(false);
      } finally {
        setLoading(false);
      }
    };

    verifyCode();
  }, [code]);

  useEffect(() => {
    if (verified === true) {
      const timeout = setTimeout(() => {
        router.push("/auth/login");
      }, 2000);

      return () => clearTimeout(timeout);
    }
  }, [verified]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="flex flex-col items-center">
          {email && (
            <>
              <CheckCircle className="text-green-500 w-12 h-12 mb-2" />
              <CardTitle className="text-2xl text-center">
                Check Your Email
              </CardTitle>
            </>
          )}
          {code && loading && (
            <>
              <Loader2 className="animate-spin text-blue-500 w-12 h-12 mb-2" />
              <CardTitle className="text-2xl text-center">
                Verifying your account...
              </CardTitle>
            </>
          )}
          {code && !loading && verified === true && (
            <>
              <CheckCircle className="text-green-500 w-12 h-12 mb-2" />
              <CardTitle className="text-2xl text-center">
                Account Verified
              </CardTitle>
            </>
          )}
          {code && !loading && verified === false && (
            <>
              <XCircle className="text-red-500 w-12 h-12 mb-2" />
              <CardTitle className="text-2xl text-center">
                Verification Failed
              </CardTitle>
            </>
          )}
        </CardHeader>
        <CardContent className="text-center space-y-4">
          {email && (
            <p className="text-sm text-gray-600">
              We’ve sent a verification link to your email address. Please check
              your inbox and follow the instructions to verify your account.
            </p>
          )}
          {code && !loading && verified === true && (
            <p className="text-sm text-gray-600">
              Your account has been verified. You can now log in.
            </p>
          )}
          {code && !loading && verified === false && (
            <p className="text-sm text-gray-600">
              Invalid or expired verification link. Please try again or contact
              support.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Verify;
