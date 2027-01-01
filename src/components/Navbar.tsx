"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

interface NavbarProps {
  name: string;
  routes: readonly { href: string; label: string }[];
}

export default function Navbar({ name, routes }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header
      className="relative z-20 mx-auto w-full max-w-[1500px] px-4 md:px-6 xl:px-8"
      // Close when focus leaves, so the open menu never covers the focused element.
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <div className="flex min-h-16 items-center justify-between gap-4 border-b border-edge px-2 md:min-h-[4.5rem] md:px-6">
        <Link
          href="/"
          aria-label={`GP, ${name}, home`}
          onClick={close}
          className="flex min-h-11 items-center font-serif text-4xl text-silver transition-colors duration-200 hover:text-white"
        >
          GP
        </Link>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(!open)}
          className="flex min-h-11 cursor-pointer items-center gap-3 text-lg md:hidden"
        >
          Menu
          <svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" className="size-7">
            <path d={open ? "M5 5l14 14M19 5 5 19" : "M2 6h20M2 12h20M2 18h20"} />
          </svg>
        </button>

        <nav
          id="site-menu"
          aria-label="Main"
          className={`${open ? "block" : "hidden"} absolute inset-x-4 top-full mt-3 rounded-2xl border border-edge bg-card p-3 shadow-2xl shadow-black md:static md:mt-0 md:block md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          <ul className="md:flex md:flex-wrap md:justify-end md:gap-x-9 xl:gap-x-12">
            {routes.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  onClick={close}
                  className="flex min-h-12 items-center rounded-lg px-3 text-lg underline decoration-transparent underline-offset-8 transition-colors duration-200 hover:decoration-silver aria-[current=page]:decoration-white md:min-h-11 md:px-0 md:text-base xl:text-lg"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
