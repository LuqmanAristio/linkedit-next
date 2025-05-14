"use client";

import useLogin from "@/api/admin/useLogin";
import { FormEvent, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
// import { motion, AnimatePresence } from "framer-motion";
// import { Terminal } from "lucide-react";
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { toast } from "sonner";

const Login = () => {
  const { loading, login } = useLogin();
  // let error = initialError;
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  // const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email || !password) {
      toast.error(`Login Failed!`, {
        description: "Please fill in both email and password.",
        position: `top-right`,
      });
      return;
    }

    try {
      const status = await login(email, password);

      if (status.success) {
        toast.success(`Login Success!`, {
          description: <span className="text-[#1a1a1a]">Redirect to dashboard</span>,
          position: `top-right`,
        });
      } else {
        toast.error(`Login Failed!`, {
          description: <span className="text-[#1a1a1a]">{status.message || `Login failed. Please try again. `}</span>,
          position: `top-right`,
        });
      }
    } catch (err) {
      toast.error(`Login Failed!`, {
        description:
          err instanceof Error ? err.message : "An unknown error occurred.",
        position: `top-right`,
      });
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-muted px-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-center text-2xl">Sign in</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="absolute top-5 left-1/2 transform -translate-x-1/2 w-1/4"
                >
                  <Alert className="border-red-500 bg-red-100 text-red-800">
                    <Terminal className="h-4 w-4" />
                    <AlertTitle>Its Error!</AlertTitle>
                    <AlertDescription>{errorMsg || error}</AlertDescription>
                  </Alert>
                </motion.div>
              )}
            </AnimatePresence> */}

            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                autoComplete="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? <div className="loader"></div> : "Sign in"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Not a member?{" "}
            <Link
              href={`register`}
              className="font-medium text-primary hover:underline"
            >
              Sign up
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
