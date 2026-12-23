"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { navItems, person } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { useActiveSection } from "@/lib/useActiveSection";
import { usePrefersReducedMotion } from "@/lib/useMediaQuery";

export function Navbar() {
  const ids = useMemo(() => navItems.map((item) => item.href.slice(1)), []);
  const active = useActiveSection(ids);
  const reduce = usePrefersReducedMotion();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close the mobile menu if the viewport grows into the desktop layout.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    function handleChange(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false);
    }
    desktop.addEventListener("change", handleChange);
    return () => desktop.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav aria-label="Primary" className="glass rounded-none border-x-0 border-t-0 bg-ink/80">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 sm:px-8">
          <a
            href="#top"
            className="type-heading text-[1.05rem] text-text transition-opacity hover:opacity-80"
            aria-label={`${person.name}, back to top`}
          >
            {person.name}
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const id = item.href.slice(1);
              const isActive = active === id;
              return (
                <li key={item.href} className="relative">
                  <a
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "block rounded-md px-3 py-2 text-[0.9rem] font-medium transition-colors duration-300",
                      isActive ? "text-text" : "text-muted hover:text-text",
                    )}
                  >
                    {item.label}
                  </a>
                  {isActive && (
                    <motion.span
                      aria-hidden="true"
                      layoutId={reduce ? undefined : "nav-indicator"}
                      className="bg-accent absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </li>
              );
            })}
          </ul>

          <button
            ref={toggleRef}
            type="button"
            className="glass inline-flex size-10 items-center justify-center rounded-button text-text transition-colors hover:border-white/20 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <LuX className="size-5" aria-hidden="true" /> : <LuMenu className="size-5" aria-hidden="true" />}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="mobile-menu"
              ref={menuRef}
              className="border-t border-white/8 md:hidden"
              initial={reduce ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reduce ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <ul className="mx-auto flex w-full max-w-6xl flex-col px-6 py-4 sm:px-8">
                {navItems.map((item) => {
                  const isActive = active === item.href.slice(1);
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        aria-current={isActive ? "true" : undefined}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "block rounded-md px-2 py-3 text-lg font-medium transition-colors",
                          isActive ? "text-text" : "text-muted hover:text-text",
                        )}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mx-auto w-full max-w-6xl px-6 pb-6 sm:px-8">
                <SocialLinks size="sm" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
