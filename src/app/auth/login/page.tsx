"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { toast } from "sonner";

import useLogin from "@/api/admin/useLogin";
import { AuthShell } from "@/components/auth/authShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/passwordInput";

const Login = () => {
  const { loading, login } = useLogin();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email || !password) {
      toast.error("Enter your email and password to continue");
      return;
    }

    try {
      const status = await login(email, password);

      if (status.success) {
        toast.success("Signed in", { description: "Taking you to your pages…" });
      } else {
        toast.error("Could not sign you in", {
          description: status.message || "Check your email and password.",
        });
      }
    } catch (error) {
      toast.error("Could not sign you in", {
        description:
          error instanceof Error ? error.message : "Please try again.",
      });
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      description="Sign in to edit your pages and check your stats."
      footer={
        <>
          New here?{" "}
          <Link
            href="/auth/register"
            className="text-primary font-medium hover:underline"
          >
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid gap-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            required
          />
        </div>

        <div className="grid gap-1.5">
          <Label htmlFor="password">Password</Label>
          <PasswordInput
            id="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>

        <Button
          type="submit"
          variant="brand"
          size="lg"
          className="mt-2 w-full"
          disabled={loading}
        >
          {loading ? <span className="loader" /> : "Sign in"}
        </Button>
      </form>
    </AuthShell>
  );
};

export default Login;
