import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ChevronRight,
  Flame,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  Swords,
  Trophy,
  X,
} from "lucide-react";
import { useState } from "react";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { account, logout } = useAuth();
  const navigate = useNavigate();
  const navLinks = account
    ? account.role === "admin"
      ? [
          { to: "/admin", label: "Admin", icon: <ShieldCheck size={16} /> },
          {
            to: "/leaderboard",
            label: "Leaderboard",
            icon: <Trophy size={16} />,
          },
        ]
      : [
          { to: "/", label: "Dashboard", icon: <LayoutDashboard size={16} /> },
          {
            to: "/leaderboard",
            label: "Leaderboard",
            icon: <Trophy size={16} />,
          },
        ]
    : [];

  const handleLogout = async () => {
    const wasAdmin = account?.role === "admin";
    logout();
    setMobileOpen(false);
    await navigate({ to: wasAdmin ? "/admin" : "/login" });
  };

  return (
    <div className="min-h-screen w-full min-w-0 overflow-x-clip flex flex-col bg-background">
      <header className="sticky top-0 z-40 w-full shrink-0 bg-card border-b border-border shadow-game">
        <div className="max-w-7xl w-full mx-auto px-4 h-14 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
          <Link
            to={account?.role === "admin" ? "/admin" : account ? "/" : "/login"}
            className="flex items-center gap-2 group shrink-0"
          >
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-game transition-game group-hover:scale-110">
              <Swords size={16} className="text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg text-foreground hidden sm:block">
              InterviewQuest
            </span>
          </Link>

          <nav className="hidden md:flex items-center justify-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                icon={link.icon}
                label={link.label}
              />
            ))}
          </nav>

          <div className="hidden md:flex items-center justify-self-end gap-3 min-w-0">
            {account && (
              <div className="min-w-0 text-right leading-tight">
                <div className="text-xs font-display font-bold">
                  {account.characterName}
                </div>
                <div className="text-[11px] text-muted-foreground flex items-center justify-end gap-1">
                  {account.role === "student" && (
                    <>
                      <Flame size={11} className="text-secondary" />{" "}
                      {account.currentStreak} day streak
                    </>
                  )}
                  {account.role === "admin" && "Administrator"}
                </div>
              </div>
            )}
            {account && (
              <button
                type="button"
                onClick={handleLogout}
                className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
                aria-label="Logout"
              >
                <LogOut size={18} />
              </button>
            )}
          </div>

          {account && (
            <button
              className="md:hidden col-start-3 justify-self-end p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
              onClick={() => setMobileOpen((value) => !value)}
              aria-label="Toggle menu"
              type="button"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          )}
        </div>

        {mobileOpen && account && (
          <div className="md:hidden border-t border-border bg-card px-4 py-3 flex flex-col gap-1">
            <div className="px-3 py-2 mb-1 rounded-lg bg-muted/40">
              <div className="font-display font-bold text-sm">
                {account.name}
              </div>
              <div className="text-xs text-muted-foreground">
                {account.characterName}
              </div>
            </div>
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
              >
                {link.icon}
                {link.label}
                <ChevronRight size={14} className="ml-auto" />
              </Link>
            ))}
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-destructive hover:bg-destructive/10"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        )}
      </header>

      <main className="flex-1 min-h-0 min-w-0 w-full bg-background">{children}</main>

      <footer className="w-full shrink-0 bg-card border-t border-border py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left text-xs text-muted-foreground">
          <span className="font-display font-semibold text-foreground">
            InterviewQuest
          </span>
          <span className="max-w-full break-words">
            © {new Date().getFullYear()}. Built with love using InterviewQuest
          </span>
        </div>
      </footer>
    </div>
  );
}

function NavLink({
  to,
  icon,
  label,
}: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <Link
      to={to}
      className={cn(
        "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-smooth",
        "text-muted-foreground hover:text-foreground hover:bg-muted",
      )}
      activeProps={{ className: "text-foreground bg-muted" }}
      data-ocid={`nav-link-${label.toLowerCase()}`}
    >
      {icon}
      {label}
    </Link>
  );
}
