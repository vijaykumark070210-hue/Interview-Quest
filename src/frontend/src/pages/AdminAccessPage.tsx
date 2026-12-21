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
import { Link } from "@tanstack/react-router";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";
import { type FormEvent, useState } from "react";
import { AdminPage } from "./AdminPage";

export function AdminAccessPage() {
  const { account, login, logout } = useAuth();
  const [characterName, setCharacterName] = useState("admin");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (account?.role === "admin") {
    return <AdminPage />;
  }

  if (account) {
    return (
      <div className="min-h-[calc(100vh-7rem)] flex items-center justify-center px-4 py-10 bg-background">
        <Card className="w-full max-w-md border-border shadow-game-lg">
          <CardHeader>
            <CardTitle className="font-display text-2xl">
              Admin access only
            </CardTitle>
            <CardDescription>
              You are signed in as a student. Log out to sign in as an
              administrator.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => logout()}
              className="flex-1"
            >
              Log out
            </Button>
            <Button asChild className="flex-1">
              <Link to="/">Go to dashboard</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const result = await login(characterName, password);
      if (result.role !== "admin") {
        logout();
        setError("This page is for administrator sign-in only.");
      }
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : "Unable to sign in as admin.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-7rem)] flex items-center justify-center px-4 py-10 bg-background">
      <Card className="w-full max-w-md border-border shadow-game-lg">
        <CardHeader>
          <div className="flex items-center justify-between gap-3">
            <div>
              <CardTitle className="font-display text-2xl">
                Admin sign in
              </CardTitle>
              <CardDescription className="mt-1">
                Use your administrator credentials to access the dashboard.
              </CardDescription>
            </div>
            <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center">
              <ShieldCheck className="text-primary" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="adminCharacterName">Admin name</Label>
              <Input
                id="adminCharacterName"
                value={characterName}
                onChange={(event) => setCharacterName(event.target.value)}
                autoComplete="username"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="adminPassword">Password</Label>
              <div className="relative">
                <Input
                  id="adminPassword"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  className="pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  aria-label={showPassword ? "Hide password" : "Show password"}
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
              {submitting ? "Please wait..." : "Sign in as admin"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
