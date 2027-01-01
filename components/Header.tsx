"use client";

import Link from "next/link";
import { useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";

const links = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  // No room for a fifth link in the top bar between 768px and 1023px; the footer still has it.
  { href: "/articles", label: "Articles", className: "md:hidden lg:inline" },
  { href: "/contact/#enquiry", label: "Contact" },
];

function headerJigsawPath() {
  const width = 1440;
  const base = 14;
  const count = 10;
  const step = width / count;
  let d = `M0 0 L${width} 0 L${width} ${base}`;
  for (let i = count - 1; i >= 0; i -= 1) {
    const mid = i * step + step / 2;
    const rise = i % 2 === 0 ? 16 : -12;
    d += ` L${mid + 18} ${base} C${mid + 18} ${base + rise}, ${mid - 18} ${base + rise}, ${mid - 18} ${base}`;
  }
  d += ` L0 ${base} Z`;
  return d;
}

const HEADER_JIGSAW = headerJigsawPath();

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header sticky top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:py-4">
        <Link href="/" className="flex items-center" onClick={() => setOpen(false)}>
          <BrandLogo className="site-logo" priority />
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-editorial text-sm font-bold text-ink transition hover:text-ink ${link.className ?? ""}`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/contact/#enquiry" className="btn btn-flame">
            Brief the founders
          </Link>
        </nav>
        <button
          type="button"
          className="btn btn-white px-3 py-2 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </button>
      </div>
      {open ? (
        <nav id="mobile-nav" className="border-t border-ink/20 px-5 py-4 md:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-editorial text-base font-bold text-ink"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact/#enquiry"
              className="btn btn-flame"
              onClick={() => setOpen(false)}
            >
              Brief the founders
            </Link>
          </div>
        </nav>
      ) : null}
      <svg
        className="header-jigsaw"
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path fill="#ffef7d" d={HEADER_JIGSAW} />
      </svg>
    </header>
  );
}
