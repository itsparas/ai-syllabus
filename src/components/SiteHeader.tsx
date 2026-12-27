"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  { href: "/", label: "Modules", short: "Modules", match: (p: string) => p === "/" || p.startsWith("/modules") },
  { href: "/plan", label: "34-week plan", short: "Plan", match: (p: string) => p.startsWith("/plan") },
];

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  return (
    <header className="site-header">
      <div className="inner">
        <Link href="/" className="wordmark">
          <span className="long">AI Engineer Syllabus</span>
          <span className="short">Syllabus</span>
        </Link>
        <nav className="site-nav" aria-label="Main">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} aria-current={item.match(pathname) ? "page" : undefined}>
              <span className="long">{item.label}</span>
              <span className="short">{item.short}</span>
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
