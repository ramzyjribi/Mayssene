"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type AvatarMood = "neutre" | "sourire" | "blink" | "wink" | "coucou";

const avatarSources: Record<AvatarMood, string> = {
  neutre: "/avatar/clean/avatar_neutre.webp",
  sourire: "/avatar/clean/avatar_sourire.webp",
  blink: "/avatar/clean/avatar_blink.webp",
  wink: "/avatar/clean/avatar_wink.webp",
  coucou: "/avatar/clean/avatar_coucou.webp",
};

const avatarMoods = Object.keys(avatarSources) as AvatarMood[];

type SequenceStep = {
  mood: AvatarMood;
  duration: number;
};

const introSequence: SequenceStep[] = [
  { mood: "neutre", duration: 450 },
  { mood: "blink", duration: 120 },
  { mood: "neutre", duration: 140 },
  { mood: "blink", duration: 120 },
  { mood: "neutre", duration: 360 },
  { mood: "sourire", duration: 700 },
  { mood: "wink", duration: 360 },
  { mood: "coucou", duration: 900 },
  { mood: "neutre", duration: 400 },
];

const clickSequence: SequenceStep[] = [
  { mood: "sourire", duration: 500 },
  { mood: "wink", duration: 350 },
  { mood: "coucou", duration: 800 },
  { mood: "neutre", duration: 300 },
];

export default function AnimatedAvatar() {
  const [mood, setMood] = useState<AvatarMood>("neutre");
  const [assetsReady, setAssetsReady] = useState(false);
  const timers = useRef<number[]>([]);
  const intervalRef = useRef<number | null>(null);
  const isAnimating = useRef(false);
  const isHovering = useRef(false);

  const clearTimers = useCallback(() => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  }, []);

  const runSequence = useCallback(
    (sequence: SequenceStep[]) => {
      if (isAnimating.current) {
        return;
      }

      isAnimating.current = true;
      clearTimers();

      let elapsed = 0;
      sequence.forEach((step, index) => {
        const timer = window.setTimeout(() => {
          setMood(step.mood);

          if (index === sequence.length - 1) {
            const endTimer = window.setTimeout(() => {
              isAnimating.current = false;
              setMood(isHovering.current ? "sourire" : "neutre");
            }, step.duration);
            timers.current.push(endTimer);
          }
        }, elapsed);

        timers.current.push(timer);
        elapsed += step.duration;
      });
    },
    [clearTimers],
  );

  useEffect(() => {
    let cancelled = false;

    const preloadAvatar = async (source: string) => {
      const image = new window.Image();
      image.decoding = "async";
      image.src = source;

      if (!image.complete) {
        await new Promise<void>((resolve, reject) => {
          image.onload = () => resolve();
          image.onerror = () => reject(new Error(`Impossible de charger ${source}`));
        });
      }

      await image.decode().catch(() => undefined);
    };

    Promise.all(avatarMoods.map((avatarMood) => preloadAvatar(avatarSources[avatarMood])))
      .then(() => {
        if (!cancelled) {
          setAssetsReady(true);
        }
      })
      .catch(() => {
        // Keep the neutral avatar visible if an optional animation frame is unavailable.
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (assetsReady) {
      runSequence(introSequence);
    }
  }, [assetsReady, runSequence]);

  useEffect(() => {
    if (!assetsReady) {
      return;
    }

    const scheduleBlink = () => {
      if (intervalRef.current) {
        window.clearTimeout(intervalRef.current);
      }

      const delay = 4000 + Math.random() * 4000;
      intervalRef.current = window.setTimeout(() => {
        if (!isAnimating.current && !isHovering.current) {
          runSequence([
            { mood: "blink", duration: 120 },
            { mood: "neutre", duration: 120 },
          ]);
        }

        scheduleBlink();
      }, delay);
    };

    scheduleBlink();

    return () => {
      clearTimers();
      if (intervalRef.current) {
        window.clearTimeout(intervalRef.current);
      }
    };
  }, [assetsReady, clearTimers, runSequence]);

  const handlePointerEnter = () => {
    isHovering.current = true;
    if (assetsReady && !isAnimating.current) {
      setMood("sourire");
    }
  };

  const handlePointerLeave = () => {
    isHovering.current = false;
    if (assetsReady && !isAnimating.current) {
      setMood("neutre");
    }
  };

  return (
    <button
      type="button"
      aria-label="Avatar animé de Mayssene"
      className="avatar-stage group relative mx-auto flex aspect-square w-full max-w-[300px] cursor-pointer items-center justify-center rounded-full outline-none transition-transform duration-500 hover:scale-[1.03] focus-visible:ring-4 focus-visible:ring-[#d6b85f]/40 sm:max-w-[380px]"
      onClick={() => assetsReady && runSequence(clickSequence)}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <span className="absolute inset-[7%] rounded-full bg-[#fff8ee]/75 shadow-[0_28px_90px_rgba(153,115,135,0.22)]" />
      <span className="absolute inset-[12%] rounded-full border border-white/80" />
      <Image
        src={avatarSources[mood]}
        alt=""
        width={720}
        height={720}
        preload={mood === "neutre"}
        loading={mood === "neutre" ? undefined : "eager"}
        unoptimized
        className="avatar-breathe relative z-10 h-full w-full object-contain"
      />
    </button>
  );
}
