"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { memo, useMemo, useSyncExternalStore } from "react";

type BirthdayBannerProps = {
  birthDate: string;
};

type BannerState =
  | {
      status: "countdown";
      age: number;
      days: number;
      hours: number;
      minutes: number;
      seconds: number;
    }
  | {
      status: "birthday";
      age: number;
    }
  | {
      status: "after";
      age: number;
      daysSince: number;
    }
  | {
      status: "hidden";
      age: number;
    };

const dayMs = 24 * 60 * 60 * 1000;

function getBannerState(now: Date, birthDate: string): BannerState {
  const birth = new Date(`${birthDate}T00:00:00`);
  const year = now.getFullYear();
  const birthday = new Date(year, birth.getMonth(), birth.getDate());
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const nextAge = year - birth.getFullYear();
  const isBirthday =
    today.getMonth() === birthday.getMonth() &&
    today.getDate() === birthday.getDate();

  if (today < birthday) {
    const diff = birthday.getTime() - now.getTime();

    return {
      status: "countdown",
      age: nextAge,
      days: Math.max(0, Math.floor(diff / dayMs)),
      hours: Math.max(0, Math.floor((diff % dayMs) / (60 * 60 * 1000))),
      minutes: Math.max(0, Math.floor((diff % (60 * 60 * 1000)) / (60 * 1000))),
      seconds: Math.max(0, Math.floor((diff % (60 * 1000)) / 1000)),
    };
  }

  if (isBirthday) {
    return {
      status: "birthday",
      age: nextAge,
    };
  }

  const daysSince = Math.floor((today.getTime() - birthday.getTime()) / dayMs);

  if (daysSince <= 7) {
    return {
      status: "after",
      age: nextAge,
      daysSince,
    };
  }

  return {
    status: "hidden",
    age: nextAge,
  };
}

export default function BirthdayBanner({ birthDate }: BirthdayBannerProps) {
  const timestamp = useSyncExternalStore(subscribeToClock, getClockSnapshot, getServerSnapshot);
  const now = useMemo(() => (timestamp === 0 ? null : new Date(timestamp)), [timestamp]);

  const state = useMemo(
    () => getBannerState(now ?? new Date(0), birthDate),
    [birthDate, now],
  );

  if (!now || state.status === "hidden") {
    return null;
  }

  return (
    <aside
      aria-live="polite"
      className="birthday-banner relative overflow-hidden border-y border-[#f0d7df] bg-[#fff6f0] px-5 py-5 text-[#513f4a]"
    >
      <BirthdayDecorations status={state.status} />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-3 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <m.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9c6b83]">
            Anniversaire
          </p>
          <p className="mt-1 text-lg font-semibold sm:text-xl">
            {state.status === "countdown"
              ? `Bientôt ${state.age} ans pour Mayssene`
              : state.status === "birthday"
                ? `🎂 Joyeux ${state.age}ème anniversaire Mayssene !`
                : `Merci pour les jolies pensées d'anniversaire ✨`}
          </p>
        </m.div>

        {state.status === "countdown" ? (
          <div className="grid grid-cols-4 gap-2 text-center">
            <TimePill value={state.days} label="jours" />
            <TimePill value={state.hours} label="h" />
            <TimePill value={state.minutes} label="min" />
            <TimePill value={state.seconds} label="s" />
          </div>
        ) : (
          <p className="text-sm text-[#7a5c69]">
            {state.status === "birthday"
              ? "Une journée spéciale, douce et pleine d'étoiles."
              : `La fête continue encore un peu, jour ${state.daysSince}/7.`}
          </p>
        )}
      </div>
    </aside>
  );
}

function subscribeToClock(callback: () => void) {
  const timer = window.setInterval(callback, 1000);

  return () => window.clearInterval(timer);
}

function getClockSnapshot() {
  return Math.floor(Date.now() / 1000) * 1000;
}

function getServerSnapshot() {
  return 0;
}

function TimePill({ value, label }: { value: number; label: string }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <span className="rounded-[8px] border border-white/80 bg-white/70 px-3 py-2 shadow-sm">
      <span className="relative block h-7 overflow-hidden text-lg font-bold tabular-nums text-[#5a4650]">
        <AnimatePresence initial={false} mode="wait">
          <m.span
            key={value}
            className="absolute inset-0"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.16 }}
          >
            {value.toString().padStart(2, "0")}
          </m.span>
        </AnimatePresence>
      </span>
      <span className="block text-[11px] uppercase tracking-[0.12em] text-[#9c6b83]">
        {label}
      </span>
    </span>
  );
}

const BirthdayDecorations = memo(function BirthdayDecorations({
  status,
}: {
  status: BannerState["status"];
}) {
  const confettiCount = status === "birthday" ? 36 : status === "countdown" ? 8 : 10;
  const balloons = [
    { left: "3%", color: "#d98aaa", delay: "0s" },
    { left: "48%", color: "#d6b85f", delay: "0.7s" },
    { left: "92%", color: "#9f8bd1", delay: "1.25s" },
  ] as const;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {balloons.map((balloon, index) => (
        <span
          key={balloon.left}
          className="birthday-balloon absolute top-2"
          style={{
            left: balloon.left,
            backgroundColor: balloon.color,
            animationDelay: balloon.delay,
            transform: index === 2 ? "scale(0.88)" : undefined,
          }}
        />
      ))}
      {[
        { left: "14%", top: "20%", delay: "0.2s" },
        { left: "72%", top: "16%", delay: "0.8s" },
        { left: "84%", top: "66%", delay: "1.3s" },
      ].map((sparkle) => (
        <span
          key={`${sparkle.left}-${sparkle.top}`}
          className="birthday-sparkle absolute text-[#d6b85f]"
          style={{ left: sparkle.left, top: sparkle.top, animationDelay: sparkle.delay }}
        >
          ✦
        </span>
      ))}
      {Array.from({ length: confettiCount }).map((_, index) => (
        <span
          key={index}
          className="confetti-piece absolute top-[-12px] h-3 w-2 rounded-[2px]"
          style={{
            left: `${4 + ((index * 37) % 92)}%`,
            animationDelay: `${(index % 9) * 0.16}s`,
            animationDuration: `${1.8 + (index % 4) * 0.28}s`,
            backgroundColor: ["#d6b85f", "#d98aaa", "#b9a3dc", "#97b7a6"][
              index % 4
            ],
          }}
        />
      ))}
    </div>
  );
});
