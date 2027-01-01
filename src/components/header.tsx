"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { contactInfo, navLinks } from "@/lib/data";
import { Container } from "@/components/ui/container";
import { ThemeToggle } from "@/components/theme-toggle";

// Kontakt ma w nagłówku własny przycisk, więc nie powtarzamy go w menu.
const headerLinks = navLinks.filter((link) => link.href !== "#kontakt");

// Linki do sekcji to zwykłe <a>: next/link nie przewija ponownie do tej samej sekcji.
const contactHref = "/#kontakt";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      menuButtonRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        isScrolled || isOpen
          ? "border-surface-border bg-background"
          : "border-transparent bg-background"
      }`}
    >
      <Container>
        <nav className="flex h-18 items-center justify-between py-4" aria-label="Nawigacja główna">
          <Link href="/" className="text-lg font-semibold text-foreground">
            Sinez Digital
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            {headerLinks.map((link) => (
              <a
                key={link.href}
                href={`/${link.href}`}
                className="text-base transition-colors hover:text-accent-text"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
              className="hidden text-base font-extrabold hover:text-accent-text lg:inline"
            >
              {contactInfo.phone}
            </a>

            <ThemeToggle />

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? "Zamknij menu" : "Otwórz menu"}
              aria-expanded={isOpen}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-surface-border text-foreground lg:hidden"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </Container>

      {/* Bez animacji height: framer-motion przywraca wtedy pozycję strony i kasuje skok do sekcji. */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="border-b border-surface-border bg-background lg:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              {headerLinks.map((link) => (
                <a
                  key={link.href}
                  href={`/${link.href}`}
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg px-3 py-3 text-base text-foreground transition-colors hover:bg-surface"
                >
                  {link.label}
                </a>
              ))}
              <a href={contactHref} onClick={() => setIsOpen(false)} className="btn-primary mt-2">
                Opowiedz o pomyśle
              </a>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
