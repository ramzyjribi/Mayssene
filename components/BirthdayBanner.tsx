"use client";

import { useMemo, useSyncExternalStore } from "react";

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
      className="relative overflow-hidden border-y border-[#f0d7df] bg-[#fff6f0] px-5 py-4 text-[#513f4a]"
    >
      {state.status === "birthday" ? <Confetti /> : null}
      <div className="mx-auto flex max-w-6xl flex-col gap-3 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <div>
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
        </div>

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
  return (
    <span className="rounded-[8px] border border-white/80 bg-white/70 px-3 py-2 shadow-sm">
      <span className="block text-lg font-bold tabular-nums text-[#5a4650]">
        {value.toString().padStart(2, "0")}
      </span>
      <span className="block text-[11px] uppercase tracking-[0.12em] text-[#9c6b83]">
        {label}
      </span>
    </span>
  );
}

function Confetti() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {Array.from({ length: 18 }).map((_, index) => (
        <span
          key={index}
          className="confetti-piece absolute top-[-12px] h-3 w-2 rounded-[2px]"
          style={{
            left: `${8 + index * 5}%`,
            animationDelay: `${(index % 6) * 0.18}s`,
            backgroundColor: ["#d6b85f", "#d98aaa", "#b9a3dc", "#97b7a6"][
              index % 4
            ],
          }}
        />
      ))}
    </div>
  );
}
