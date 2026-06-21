"use client";

import Image from "next/image";
import { AnimatePresence, m } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { RevealCard, RevealSection, StaggerContainer } from "@/components/motion/Reveal";
import type { KpopProfile } from "@/data/kpop";

type KpopGalleryProps = {
  title: string;
  items: KpopProfile[];
  compact?: boolean;
};

export default function KpopGallery({ title, items, compact = false }: KpopGalleryProps) {
  const [selectedProfile, setSelectedProfile] = useState<KpopProfile | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    if (!selectedProfile) {
      return;
    }

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProfile(null);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) {
        return;
      }

      const focusableElements = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      const firstElement = focusableElements.at(0);
      const lastElement = focusableElements.at(-1);

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [selectedProfile]);

  return (
    <div className="mt-10">
      <RevealSection>
        <h3 className="text-2xl font-black text-[#46313d]">{title}</h3>
      </RevealSection>
      <StaggerContainer
        className={`mt-5 grid gap-4 ${compact ? "sm:grid-cols-2 lg:grid-cols-5" : "sm:grid-cols-2 lg:grid-cols-4"}`}
      >
        {items.map((item) => (
          <RevealCard key={item.name}>
            <article className="photocard motion-card group flex h-full flex-col overflow-hidden rounded-[8px] border border-white/80 bg-white/70 shadow-sm">
              <div className={`photocard-image relative overflow-hidden ${compact ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes={compact ? "(min-width: 1024px) 20vw, 50vw" : "(min-width: 1024px) 25vw, 50vw"}
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="photocard-badge">{compact ? "Bias" : "Favori"}</span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h4 className="text-lg font-bold text-[#46313d]">{item.name}</h4>
                <p className="mt-2 text-sm leading-6 text-[#725b65]">{item.description}</p>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => setSelectedProfile(item)}
                  className="mt-4 inline-flex min-h-11 w-full items-center justify-between gap-3 border-t border-[#ead7df] pt-3 text-left text-sm font-bold text-[#875f75] transition hover:text-[#46313d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9c6b83]"
                >
                  <span>En savoir plus</span>
                  <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-full border border-[#d8b8c7] text-base">
                    i
                  </span>
                </button>
              </div>
            </article>
          </RevealCard>
        ))}
      </StaggerContainer>

      <AnimatePresence>
        {selectedProfile ? (
          <m.div
            className="fixed inset-0 z-[100] flex items-end justify-center bg-[#2a1d24]/60 sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedProfile(null);
              }
            }}
          >
            <m.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              aria-describedby={descriptionId}
              className="relative grid max-h-[92svh] w-full overflow-y-auto rounded-t-[8px] border border-white/80 bg-[#fffaf6] shadow-[0_24px_80px_rgba(42,29,36,0.32)] sm:max-w-3xl sm:grid-cols-[0.85fr_1.15fr] sm:rounded-[8px]"
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 22, scale: 0.985 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Fermer la fiche"
                onClick={() => setSelectedProfile(null)}
                className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-white/90 text-2xl leading-none text-[#46313d] shadow-sm transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9c6b83]"
              >
                <span aria-hidden="true">×</span>
              </button>

              <div className={`relative min-h-64 overflow-hidden bg-[#f3e4eb] sm:min-h-full`}>
                <Image
                  src={selectedProfile.image}
                  alt={selectedProfile.name}
                  fill
                  sizes="(min-width: 640px) 320px, 100vw"
                  className="object-cover"
                />
                <span className="photocard-badge left-4 right-auto top-4">
                  {compact ? "Mon bias" : "Groupe favori"}
                </span>
              </div>

              <div className="p-6 pt-7 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#9c6b83]">
                  {compact ? "Portrait" : "À découvrir"}
                </p>
                <h2 id={titleId} className="mt-2 pr-10 text-3xl font-black text-[#46313d]">
                  {selectedProfile.name}
                </h2>
                <p id={descriptionId} className="mt-4 text-[15px] leading-7 text-[#725b65]">
                  {selectedProfile.presentation}
                </p>

                <div className="mt-6 border-l-4 border-[#d6b85f] bg-[#fff4df] px-4 py-4">
                  <h3 className="text-sm font-black uppercase tracking-[0.12em] text-[#7d5f25]">
                    Pourquoi je l&apos;aime
                  </h3>
                  <p className="mt-2 text-[15px] leading-7 text-[#5f4a54]">{selectedProfile.whyILike}</p>
                </div>

                <a
                  href={selectedProfile.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#875f75] underline decoration-[#d8b8c7] underline-offset-4 transition hover:text-[#46313d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9c6b83]"
                >
                  {selectedProfile.sourceLabel}
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </m.div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
