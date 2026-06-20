"use client";

import { AnimatePresence, m } from "motion/react";
import { useEffect, useState } from "react";
import { navigationItems } from "@/data/site";

export default function SiteHeader() {
  const [activeHref, setActiveHref] = useState("#accueil");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = navigationItems
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleSection) {
          setActiveHref(`#${visibleSection.target.id}`);
        }
      },
      {
        rootMargin: "-18% 0px -64% 0px",
        threshold: [0.05, 0.2, 0.45, 0.7],
      },
    );

    sections.forEach((section) => observer.observe(section));

    const hero = document.querySelector("#accueil");
    const heroObserver = hero
      ? new IntersectionObserver(([entry]) => setShowBackToTop(!entry.isIntersecting), {
          threshold: 0.08,
        })
      : null;

    if (hero && heroObserver) {
      heroObserver.observe(hero);
    }

    return () => {
      observer.disconnect();
      heroObserver?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    const desktopQuery = window.matchMedia("(min-width: 600px)");
    const closeAtDesktopSize = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    desktopQuery.addEventListener("change", closeAtDesktopSize);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      desktopQuery.removeEventListener("change", closeAtDesktopSize);
    };
  }, [menuOpen]);

  const renderNavigation = (variant: "desktop" | "tablet" | "mobile") =>
    navigationItems.map((item) => {
      const isActive = activeHref === item.href;
      const isMobileMenu = variant === "mobile";

      return (
        <a
          key={item.href}
          href={item.href}
          aria-current={isActive ? "location" : undefined}
          onClick={() => {
            setActiveHref(item.href);
            setMenuOpen(false);
          }}
          className={
            isMobileMenu
              ? `rounded-[8px] px-4 py-3 text-base font-semibold transition-colors ${
                  isActive
                    ? "bg-[#46313d] text-white"
                    : "text-[#725b65] hover:bg-[#f7edf3] hover:text-[#46313d]"
                }`
              : `nav-link relative rounded-[8px] px-3 py-2 text-sm font-semibold transition-colors ${
                  isActive ? "text-[#46313d]" : "text-[#725b65] hover:text-[#46313d]"
                }`
          }
        >
          {isActive && !isMobileMenu ? (
            <m.span
              layoutId={`active-navigation-${variant}`}
              className="absolute inset-0 -z-10 rounded-[8px] border border-[#ead7df] bg-white/85 shadow-sm"
              transition={{ type: "spring", stiffness: 420, damping: 34 }}
            />
          ) : null}
          {item.label}
        </a>
      );
    });

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#ead7df]/80 bg-[#fffaf3]/88 px-4 py-3 backdrop-blur-xl">
        <nav className="mx-auto w-full min-w-0 max-w-6xl" aria-label="Navigation principale">
          <div className="flex w-full min-w-0 items-center justify-between gap-4">
            <a
              href="#accueil"
              className="shrink-0 text-base font-black text-[#46313d]"
              onClick={() => setMenuOpen(false)}
            >
              Mayssene World
            </a>
            <div className="hidden items-center gap-1 lg:flex">{renderNavigation("desktop")}</div>
            <a
              href="#youtube"
              className="hidden shrink-0 rounded-[8px] bg-[#46313d] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#6f4f5e] min-[600px]:inline-flex"
            >
              YouTube
            </a>
            <button
              type="button"
              aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-menu"
              title={menuOpen ? "Fermer le menu" : "Menu"}
              className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[#ead7df] bg-white/80 text-[#46313d] outline-none transition hover:bg-white focus-visible:ring-4 focus-visible:ring-[#d6b85f]/40 min-[600px]:hidden"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span aria-hidden="true" className="relative block h-4 w-5">
                <span className={`absolute left-0 top-1/2 h-0.5 w-5 bg-current transition duration-200 ${menuOpen ? "rotate-45" : "-translate-y-1.5"}`} />
                <span className={`absolute left-0 top-1/2 h-0.5 w-5 bg-current transition duration-200 ${menuOpen ? "opacity-0" : "opacity-100"}`} />
                <span className={`absolute left-0 top-1/2 h-0.5 w-5 bg-current transition duration-200 ${menuOpen ? "-rotate-45" : "translate-y-1.5"}`} />
              </span>
            </button>
          </div>
          <div className="nav-scroll mt-2 hidden w-full max-w-full gap-1 overflow-x-auto pb-1 min-[600px]:flex lg:hidden">
            {renderNavigation("tablet")}
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen ? (
            <m.div
              id="mobile-navigation-menu"
              className="absolute inset-x-0 top-full border-b border-[#ead7df] bg-[#fffaf3]/96 px-4 py-3 shadow-xl shadow-[#46313d]/10 backdrop-blur-xl min-[600px]:hidden"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <div className="mx-auto grid max-w-xl gap-1">{renderNavigation("mobile")}</div>
            </m.div>
          ) : null}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {showBackToTop ? (
          <m.a
            href="#accueil"
            aria-label="Retour en haut"
            title="Retour en haut"
            className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-[#46313d] text-xl font-bold text-white shadow-lg shadow-[#46313d]/20 outline-none focus-visible:ring-4 focus-visible:ring-[#d6b85f]/45"
            initial={{ opacity: 0, y: 12, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.9 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.94 }}
          >
            ↑
          </m.a>
        ) : null}
      </AnimatePresence>
    </>
  );
}
