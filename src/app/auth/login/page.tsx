"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

import useLogin from "@/api/admin/useLogin";
import { AuthShell } from "@/components/auth/authShell";
import { FormError } from "@/components/auth/formError";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/passwordInput";

const Login = () => {
  const { loading, error, login } = useLogin();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Success needs no announcement — the redirect is the confirmation, and
    // the button stays busy until it lands. Failures render inline below.
    await login(email, password);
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

        <FormError message={error} />

        <Button
          type="submit"
          variant="brand"
          size="lg"
          className="mt-2 w-full"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="loader" />
              Signing you in…
            </>
          ) : (
            "Sign in"
          )}
        </Button>
      </form>
    </AuthShell>
  );
};

export default Login;
