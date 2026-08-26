"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BracketMark from "./BracketMark";

const LINKS: [string, string][] = [
  ["/work", "Work"],
  ["/studio", "Studio"],
  ["/contact", "Contact"],
];

function ThemeToggle({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
  return (
    <button className="themebtn" onClick={onToggle} aria-label="Toggle colour theme">
      [ <span className="bk">{dark ? "light" : "dark"}</span> ]
    </button>
  );
}

export default function Nav({ initialDark }: { initialDark: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(initialDark);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    // EDIT: persisted for a year; layout reads this cookie server-side to avoid a flash.
    document.cookie = `theme=${next ? "dark" : "light"};path=/;max-age=31536000;samesite=lax`;
  };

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
              <Link key={href} href={href} className={`link ${isActive(href) ? "active" : ""}`}>
                {label}
              </Link>
            ))}
            <ThemeToggle dark={dark} onToggle={toggleTheme} />
            <Link className="btn" href="/contact">
              Start a project
            </Link>
          </nav>

          <button className="menutoggle" onClick={() => setOpen(true)}>
            [ menu ]
          </button>
        </div>
      </header>

      <div className={`mobile-menu${open ? " open" : ""}`}>
        <div className="mm-top">
          <BracketMark size={28} />
          <button className="mm-close" onClick={() => setOpen(false)}>
            [ close × ]
          </button>
        </div>
        <div className="mm-links">
          {([["/", "Home"], ...LINKS] as [string, string][]).map(([href, label], i) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>
              <span className="idx">0{i + 1}</span>
              {label}
            </Link>
          ))}
        </div>
        <div className="mm-foot">
          <span>Cardiff, UK</span>
          <ThemeToggle dark={dark} onToggle={toggleTheme} />
        </div>
      </div>
    </>
  );
}
