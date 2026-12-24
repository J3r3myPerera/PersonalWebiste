"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { navLinks } from "@/lib/content";

export default function Navigation() {
  const [active, setActive] = useState("");

  // Mark the section being read.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const href = `#${e.target.id}`;
          if (e.isIntersecting) setActive(href);
          else setActive((current) => (current === href ? "" : current));
        }
      },
      { rootMargin: "-30% 0px -69% 0px" },
    );
    navLinks.forEach((l) => {
      const section = document.querySelector(l.href);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="z-10 bg-bg md:sticky md:top-0">
      <nav
        aria-label="Primary"
        className="wrap flex flex-wrap items-center gap-x-8 pt-2 md:h-[var(--nav)] md:flex-nowrap md:pt-0"
      >
        <a
          href="#top"
          className="flex min-h-[44px] items-center font-display font-bold transition-colors duration-200 hover:text-accent"
        >
          Jeremy Perera
        </a>
        <ul className="order-last flex w-full gap-x-[min(1.25rem,4vw)] md:order-none md:ml-auto md:w-auto md:gap-x-7">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={active === l.href ? "true" : undefined}
                className="flex min-h-[44px] items-center whitespace-nowrap text-small font-medium text-muted transition-colors duration-200 hover:text-ink aria-[current]:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-auto md:ml-0">
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
