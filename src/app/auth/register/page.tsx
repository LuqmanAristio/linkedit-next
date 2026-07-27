"use client";

import { Check, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { HandleCreateUser } from "@/api/admin/registerUser";
import { AuthShell } from "@/components/auth/authShell";
import { FormError } from "@/components/auth/formError";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/passwordInput";
import { cn } from "@/lib/utils";

const RULES = [
  { label: "At least 8 characters", test: (v: string) => v.length >= 8 },
  { label: "Contains a number", test: (v: string) => /\d/.test(v) },
  { label: "Contains a letter", test: (v: string) => /[a-z]/i.test(v) },
];

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repassword, setRepassword] = useState("");
  const [touched, setTouched] = useState({ password: false, repassword: false });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  const passwordOk = RULES.every((rule) => rule.test(password));
  const matchOk = repassword !== "" && repassword === password;
  const canSubmit =
    name.trim() !== "" && email.trim() !== "" && passwordOk && matchOk;

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!canSubmit) return;

    setLoading(true);
    setError(null);

    const { success, message } = await HandleCreateUser(
      name.trim(),
      email.trim(),
      password
    );

    if (!success) {
      setError(message || "Please try again.");
      setLoading(false);
      return;
    }

    // The verify screen says everything the success toast used to. Loading
    // stays on so the button carries through to it rather than going idle.
    router.push(`/auth/verify?email=${encodeURIComponent(email.trim())}`);
  };

  return (
    <AuthShell
      title="Create your account"
      description="One account, as many bio pages as you need."
      footer={
        <>
          Already registered?{" "}
          <Link
            href="/auth/login"
            className="text-primary font-medium hover:underline"
          >
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid gap-1.5">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Ava Runs"
            required
          />
        </div>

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
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, password: true }))}
            aria-invalid={touched.password && !passwordOk}
            required
          />
          <ul className="mt-1 flex flex-col gap-1">
            {RULES.map((rule) => {
              const ok = rule.test(password);
              return (
                <li
                  key={rule.label}
                  className={cn(
                    "flex items-center gap-1.5 text-xs transition-colors",
                    ok ? "text-success" : "text-muted-foreground"
                  )}
                >
                  {ok ? (
                    <Check className="size-3.5" />
                  ) : (
                    <span className="border-muted-foreground/40 size-3.5 rounded-full border" />
                  )}
                  {rule.label}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="grid gap-1.5">
          <Label htmlFor="repassword">Repeat password</Label>
          <PasswordInput
            id="repassword"
            autoComplete="new-password"
            value={repassword}
            onChange={(event) => setRepassword(event.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, repassword: true }))}
            aria-invalid={touched.repassword && !matchOk}
            required
          />
          {touched.repassword && !matchOk && (
            <p className="text-destructive flex items-center gap-1.5 text-xs">
              <X className="size-3.5" />
              Passwords do not match
            </p>
          )}
        </div>

        <FormError message={error} />

        <Button
          type="submit"
          variant="brand"
          size="lg"
          className="mt-2 w-full"
          disabled={loading || !canSubmit}
        >
          {loading ? (
            <>
              <span className="loader" />
              Creating your account…
            </>
          ) : (
            "Create account"
          )}
        </Button>
      </form>
    </AuthShell>
  );
};

export default Register;
