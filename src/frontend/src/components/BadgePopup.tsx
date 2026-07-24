import { cn } from "@/lib/utils";
import { Shield, Star, Target, Trophy, X, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import type { BadgeData } from "../types/game";

interface BadgePopupProps {
  badge: BadgeData | null;
  onClose: () => void;
  autoClose?: number;
}

const iconMap: Record<string, React.ReactNode> = {
  trophy: <Trophy size={32} />,
  star: <Star size={32} />,
  zap: <Zap size={32} />,
  shield: <Shield size={32} />,
  target: <Target size={32} />,
};

export function BadgePopup({
  badge,
  onClose,
  autoClose = 4000,
}: BadgePopupProps) {
  useEffect(() => {
    if (!badge) return;
    const t = setTimeout(onClose, autoClose);
    return () => clearTimeout(t);
  }, [badge, autoClose, onClose]);

  return (
    <AnimatePresence>
      {badge && (
        <motion.div
          key={badge.id}
          initial={{ opacity: 0, scale: 0.5, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -20 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          className="fixed bottom-6 right-6 z-50 max-w-xs"
          data-ocid="badge-popup"
        >
          <div className="relative rounded-2xl border border-accent/40 bg-card shadow-game-lg overflow-hidden">
            {/* Glow overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-primary/5 pointer-events-none" />

            {/* Content */}
            <div className="relative p-4 flex items-start gap-3">
              {/* Badge icon */}
              <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-accent to-primary flex items-center justify-center text-accent-foreground shadow-game glow-accent">
                {iconMap[badge.icon] || <Trophy size={32} />}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-xs uppercase tracking-widest text-accent font-semibold mb-0.5">
                  Achievement Unlocked!
                </p>
                <p className="font-display font-bold text-base text-foreground leading-tight">
                  {badge.title}
                </p>
                <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">
                  {badge.description}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="flex-shrink-0 p-1 rounded-md text-muted-foreground hover:text-foreground transition-smooth"
                aria-label="Close badge"
              >
                <X size={14} />
              </button>
            </div>

            {/* Progress bar — auto close indicator */}
            <BadgeAutoCloseBar duration={autoClose} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function BadgeAutoCloseBar({ duration }: { duration: number }) {
  const [width, setWidth] = useState(100);

  useEffect(() => {
    setWidth(100);
    const start = Date.now();
    const id = setInterval(() => {
      const elapsed = Date.now() - start;
      const remaining = Math.max(0, 100 - (elapsed / duration) * 100);
      setWidth(remaining);
      if (remaining === 0) clearInterval(id);
    }, 50);
    return () => clearInterval(id);
  }, [duration]);

  return (
    <div className="h-0.5 bg-muted">
      <div
        className="h-full bg-accent transition-none"
        style={{ width: `${width}%`, transition: "width 0.05s linear" }}
      />
    </div>
  );
}

// Queue-based badge manager
interface BadgeQueueProps {
  badges: BadgeData[];
  onDismiss: (id: string) => void;
}

export function BadgeQueue({ badges, onDismiss }: BadgeQueueProps) {
  const current = badges[0] ?? null;
  return (
    <BadgePopup
      badge={current}
      onClose={() => current && onDismiss(current.id)}
    />
  );
}
