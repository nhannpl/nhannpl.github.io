"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAVIGATION, SITE } from "@/core/constants";
import { ThemeSwitcher } from "@/components/theme-switcher";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="brand" href="/" aria-label={`${SITE.name}, home`}>
          <span className="brand__mark" aria-hidden="true">
            <span>N</span><span>N</span>
          </span>
          <span className="brand__name">{SITE.name}</span>
        </Link>

        <button
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          className="menu-toggle"
          onClick={() => setMenuOpen((value) => !value)}
          type="button"
        >
          <span /><span />
        </button>

        <div className="site-header__panel" data-open={menuOpen}>
          <nav aria-label="Primary navigation" className="site-nav">
            {NAVIGATION.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link className="site-nav__link" data-active={active} href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
}
