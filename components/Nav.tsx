"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BracketMark from "./BracketMark";

const LINKS: [string, string][] = [
  ["/work", "Work"],
  ["/studio", "Studio"],
  ["/contact", "Contact"],
];

function ThemeToggle({
  dark,
  onToggle,
}: {
  dark: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      className="themebtn"
      onClick={onToggle}
      aria-pressed={dark}
      aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
    >
      [ <span className="bk">{dark ? "light" : "dark"}</span> ]
    </button>
  );
}

export default function Nav({ initialDark }: { initialDark: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(initialDark);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    // EDIT: persisted for a year; layout reads this cookie server-side to avoid a flash.
    document.cookie = `theme=${next ? "dark" : "light"};path=/;max-age=31536000;samesite=lax`;
  };

  const closeMenu = () => {
    setOpen(false);
    menuToggleRef.current?.focus();
  };

  // Trap focus inside the open mobile menu and let Escape close it.
  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    if (!menu) return;

    const focusable = Array.from(
      menu.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
    );
    focusable[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu();
        return;
      }
      if (e.key !== "Tab" || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // React 18 doesn't special-case the boolean `inert` DOM attribute — pass "" so it's
  // rendered as a bare boolean HTML attribute instead of a stringified "true"/"false".
  const inertProps = !open
    ? ({ inert: "" } as unknown as { inert?: boolean })
    : {};

  return (
    <>
      <header className="nav">
        <div className="wrap">
          <Link className="brand" href="/" aria-label="MacroStudio home">
            <BracketMark size={30} />
            <span className="wordmark">
              MacroStudio<span className="d">.dev</span>
            </span>
          </Link>

          <nav className="navlinks">
            {LINKS.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className={`link ${isActive(href) ? "active" : ""}`}
              >
                {label}
              </Link>
            ))}
            <ThemeToggle dark={dark} onToggle={toggleTheme} />
            <Link className="btn" href="/contact">
              Start a project
            </Link>
          </nav>

          <button
            className="menutoggle"
            ref={menuToggleRef}
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-haspopup="dialog"
            aria-label="Open menu"
          >
            [ menu ]
          </button>
        </div>
      </header>

      <div
        className={`mobile-menu${open ? " open" : ""}`}
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        {...inertProps}
      >
        <div className="mm-top">
          <BracketMark size={28} />
          <button className="mm-close" onClick={closeMenu}>
            [ close × ]
          </button>
        </div>
        <div className="mm-links">
          {([["/", "Home"], ...LINKS] as [string, string][]).map(
            ([href, label], i) => (
              <Link key={href} href={href} onClick={() => setOpen(false)}>
                <span className="idx">0{i + 1}</span>
                {label}
              </Link>
            ),
          )}
        </div>
        <div className="mm-foot">
          <span>Cardiff, UK</span>
          <ThemeToggle dark={dark} onToggle={toggleTheme} />
        </div>
      </div>
    </>
  );
}
