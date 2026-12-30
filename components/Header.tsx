"use client";

import Link from "next/link";
import { useState } from "react";
import { SiteImage } from "@/components/SiteImage";

const links = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact/#enquiry", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <SiteImage
            src="/images/jvish-logo.png"
            alt="Jvish"
            width={148}
            height={58}
            className="h-8 w-auto"
            preload
          />
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-editorial text-sm font-semibold text-ink/70 transition hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact/#enquiry"
            className="bg-ink px-4 py-2 font-editorial text-sm font-bold text-white"
          >
            Brief the founders
          </Link>
        </nav>
        <button
          type="button"
          className="border border-line px-3 py-2 font-editorial text-sm font-semibold text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </button>
      </div>
      {open ? (
        <nav id="mobile-nav" className="border-t border-line px-5 py-4 md:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-editorial text-base font-semibold text-ink"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact/#enquiry"
              className="bg-ink px-4 py-2 text-center font-editorial text-sm font-bold text-white"
              onClick={() => setOpen(false)}
            >
              Brief the founders
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
