import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "@tanstack/react-router";
import { KeyRound, ShieldCheck, Sparkles, UserPlus } from "lucide-react";
import { Eye, EyeOff } from "lucide-react";
import { motion } from "motion/react";
import { type FormEvent, useState } from "react";

export function LoginPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [characterName, setCharacterName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login, register, logout } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const account =
        mode === "login"
          ? await login(characterName, password)
          : await register({ name, characterName, password });
      if (account.role === "admin") {
        logout();
        setError("Admin accounts must sign in at /admin.");
        return;
      }
      await navigate({ to: "/" });
    } catch (reason) {
      setError(
        reason instanceof Error ? reason.message : "Unable to continue.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-7rem)] grid lg:grid-cols-2">
      <section className="hidden lg:flex relative overflow-hidden border-r border-border bg-gradient-to-br from-primary/20 via-card to-accent/15 p-12 items-center">
        <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_20%_20%,oklch(var(--primary))_0,transparent_35%),radial-gradient(circle_at_80%_70%,oklch(var(--accent))_0,transparent_30%)]" />
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative max-w-lg"
        >
          <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center shadow-game mb-6">
            <Sparkles className="text-primary-foreground" />
          </div>
          <h1 className="font-display font-black text-5xl leading-tight mb-5">
            Keep your interview journey alive.
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Your level progress, weekly score, and daily streak stay connected
            to your character account even after logout.
          </p>
        </motion.div>
      </section>

      <section className="flex items-center justify-center px-4 py-10 bg-background">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <Card className="border-border shadow-game-lg">
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <CardTitle className="font-display text-2xl">
                    {mode === "login"
                      ? "Welcome back"
                      : "Create student account"}
                  </CardTitle>
                  <CardDescription className="mt-1">
                    {mode === "login"
                      ? "Continue with your existing character ID."
                      : "Choose a unique character name for the leaderboard."}
                  </CardDescription>
                </div>
                <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center">
                  {mode === "login" ? (
                    <KeyRound className="text-primary" />
                  ) : (
                    <UserPlus className="text-primary" />
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 rounded-xl bg-muted p-1 mb-6">
                <button
                  type="button"
                  onClick={() => {
                    setMode("login");
                    setError("");
                  }}
                  className={`rounded-lg px-3 py-2 text-sm font-semibold transition-smooth ${mode === "login" ? "bg-card text-foreground shadow" : "text-muted-foreground"}`}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode("register");
                    setError("");
                  }}
                  className={`rounded-lg px-3 py-2 text-sm font-semibold transition-smooth ${mode === "register" ? "bg-card text-foreground shadow" : "text-muted-foreground"}`}
                >
                  New student
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === "register" && (
                  <div className="space-y-2">
                    <Label htmlFor="name">Student name</Label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Enter your full name"
                      autoComplete="name"
                      required
                    />
                  </div>
                )}
                <div className="space-y-2">
                  <Label htmlFor="characterName">Character name</Label>
                  <Input
                    id="characterName"
                    value={characterName}
                    onChange={(event) => setCharacterName(event.target.value)}
                    placeholder="Example: CodeWarrior"
                    autoComplete="username"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="Minimum 6 characters"
                      autoComplete={
                        mode === "login" ? "current-password" : "new-password"
                      }
                      className="pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                {error && (
                  <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    {error}
                  </div>
                )}
                <Button
                  className="w-full font-display font-bold"
                  disabled={submitting}
                  type="submit"
                >
                  {submitting
                    ? "Please wait..."
                    : mode === "login"
                      ? "Sign in"
                      : "Create account"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </section>
    </div>
  );
}
