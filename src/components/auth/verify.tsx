"use client";

import { CheckCircle2, Loader2, MailCheck, XCircle } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { AuthShell } from "@/components/auth/authShell";
import { Button } from "@/components/ui/button";

type State = "sent" | "verifying" | "verified" | "failed";

const Verify = () => {
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const code = searchParams.get("code");
  const router = useRouter();

  // No code in the URL means we got here straight after signing up.
  const [state, setState] = useState<State>(code ? "verifying" : "sent");

  useEffect(() => {
    if (!code) return;

    fetch(`${process.env.NEXT_PUBLIC_BACKEND_API_URL}/verify?code=${code}`)
      .then((response) => setState(response.ok ? "verified" : "failed"))
      .catch(() => setState("failed"));
  }, [code]);

  useEffect(() => {
    if (state !== "verified") return;
    const timer = setTimeout(() => router.push("/auth/login"), 2000);
    return () => clearTimeout(timer);
  }, [state, router]);

  const content = {
    sent: {
      icon: <MailCheck className="text-primary size-10" />,
      title: "Check your inbox",
      body: email ? (
        <>
          We sent a verification link to <strong>{email}</strong>. Open it to
          activate your account.
        </>
      ) : (
        "We sent you a verification link. Open it to activate your account."
      ),
      action: (
        <Button variant="outline" asChild>
          <Link href="/auth/login">Back to sign in</Link>
        </Button>
      ),
    },
    verifying: {
      icon: <Loader2 className="text-primary size-10 animate-spin" />,
      title: "Verifying your account",
      body: "This only takes a moment.",
      action: null,
    },
    verified: {
      icon: <CheckCircle2 className="text-success size-10" />,
      title: "You're all set",
      body: "Your email is verified. Redirecting you to sign in…",
      action: (
        <Button asChild>
          <Link href="/auth/login">Sign in now</Link>
        </Button>
      ),
    },
    failed: {
      icon: <XCircle className="text-destructive size-10" />,
      title: "That link didn't work",
      body: "It may have expired or already been used. Try signing up again, or sign in if your account is already active.",
      action: (
        <div className="flex flex-wrap justify-center gap-2">
          <Button asChild>
            <Link href="/auth/register">Sign up again</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/auth/login">Sign in</Link>
          </Button>
        </div>
      ),
    },
  }[state];

  return (
    <AuthShell title={content.title} description={content.body}>
      {/* Keyed on state so each step fades in rather than swapping instantly. */}
      <div
        key={state}
        className="animate-fade-in flex flex-col items-center gap-6"
      >
        {content.icon}
        {content.action}
      </div>
    </AuthShell>
  );
};

export default Verify;
