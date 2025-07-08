"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { HandleCreateUser } from "@/api/admin/registerUser";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface RegisterForm {
  name: string;
  email: string;
  password: string;
  repassword: string;
}

const Register = () => {
  const [formData, setFormData] = useState<RegisterForm>({
    name: "",
    email: "",
    password: "",
    repassword: "",
  });

  const [message, setMessage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [passwordTouched, setPasswordTouched] = useState<boolean>(false);
  const [isPasswordValid, setIsPasswordValid] = useState<boolean>(true);
  const [repasswordTouched, setRepasswordTouched] = useState<boolean>(false);
  const [isRepasswordValid, setIsRepasswordValid] = useState<boolean>(true);

  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    if (name === "password") {
      setIsPasswordValid(validatePassword(value));
    }

    if (name === "repassword") {
      setIsRepasswordValid(value === formData.password);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { name, email, password, repassword } = formData;

    if (!name || !email || !password || !repassword) {
      setMessage("Please fill in all fields.");
      return;
    }

    if (password !== repassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true);
    setMessage("");

    const { success, message } = await HandleCreateUser(name, email, password);

    setMessage(message);
    setLoading(false);

    if (success) {
      setFormData({ name: "", email: "", password: "", repassword: "" });
      toast.success(`Success registering your account!`, {
        position: `top-right`,
      });

      router.push(`/auth/verify?email=${email}`);
    } else {
      toast.error(`Failed register, please try again`, {
        position: `top-right`,
      });
    }
  };

  const validatePassword = (password: string) => {
    return password.length >= 8 && /\d/.test(password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Sign Up</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <AnimatePresence>
              {message && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="absolute top-5 left-1/2 transform -translate-x-1/2 w-1/4"
                >
                  <Alert>
                    <Terminal className="h-4 w-4" />
                    <AlertTitle>Read Me!</AlertTitle>
                    <AlertDescription>{message}</AlertDescription>
                  </Alert>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-2">
              <Label htmlFor="name">Name*</Label>
              <Input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email*</Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password*</Label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="password"
                required
                value={formData.password}
                onChange={handleChange}
                onFocus={() => setPasswordTouched(true)}
                className={
                  !isPasswordValid && passwordTouched
                    ? "border-red-500 focus-visible:ring-red-500"
                    : ""
                }
              />
              {passwordTouched && !isPasswordValid && (
                <p className={`text-sm text-red-500`}>
                  Password must be at least 8 characters and contain a number.
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="repassword">Retype Password*</Label>
              <Input
                id="repassword"
                name="repassword"
                type="password"
                autoComplete="confirmation-password"
                required
                value={formData.repassword}
                onChange={handleChange}
                onFocus={() => setRepasswordTouched(true)}
                className={
                  !isRepasswordValid && repasswordTouched
                    ? "border-red-500 focus-visible:ring-red-500"
                    : ""
                }
              />
              {repasswordTouched && !isRepasswordValid && (
                <p className="text-sm text-red-500">Passwords do not match.</p>
              )}
            </div>

            <Button
              type="submit"
              className={`w-full ${
                !isPasswordValid ||
                !isRepasswordValid ||
                !formData.name ||
                !formData.email ||
                !formData.password ||
                !formData.repassword
                  ? "bg-gray-400 cursor-not-allowed"
                  : ""
              }`}
              disabled={
                loading ||
                !isPasswordValid ||
                !isRepasswordValid ||
                !formData.name ||
                !formData.email ||
                !formData.password ||
                !formData.repassword
              }
            >
              {loading ? "Registering..." : "Register"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already registered?{" "}
            <Link
              href={`login`}
              className="font-medium text-primary hover:underline"
            >
              Sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Register;
