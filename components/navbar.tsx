"use client";

import { Download, Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useRef, useState, useSyncExternalStore } from "react";
import { navigation, resume } from "@/lib/portfolio";

const subscribeToHydration = () => () => undefined;

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const darkThemePressed = useSyncExternalStore(
    subscribeToHydration,
    () => resolvedTheme === "dark",
    () => false,
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="nav site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="wrap header-row">
        <Link className="brand" href="/" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">OW</span>
          Overwatch
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(({ href, label }) => (
            <a key={href} className="nav-link" href={href}>{label}</a>
          ))}
        </nav>

        <div className="header-actions flex items-center gap-2">
          <button
            type="button"
            className="icon-button theme-toggle"
            aria-label="Dark theme"
            aria-pressed={darkThemePressed}
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          >
            <Moon className="moon-icon" aria-hidden="true" />
            <Sun className="sun-icon" aria-hidden="true" />
          </button>
          <a className="button button-outline header-resume" href={resume} download>
            Résumé <Download aria-hidden="true" />
          </a>
          <button
            ref={menuButton}
            type="button"
            className="icon-button nav__toggle menu-button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        className="mobile-nav"
        id="mobile-navigation"
        aria-label="Main navigation"
        hidden={!menuOpen}
      >
        <div className="wrap flex flex-col py-2">
          {navigation.map(({ href, label }) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a href={resume} download onClick={() => setMenuOpen(false)}>Download résumé</a>
        </div>
      </nav>
    </header>
  );
}
