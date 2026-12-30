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

const STRIPE_COLORS = ["#ffef7d", "#f2481d", "#19b8a6", "#bfc5ff"];
const STRIPE_SEGMENT = 56;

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
    <header className="site-header sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-md">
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
              className="site-nav-link font-editorial text-sm font-semibold text-ink/70 transition hover:text-ink"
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
        <nav id="mobile-nav" className="site-mobile-nav border-t border-line px-5 py-4 md:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="site-nav-link font-editorial text-base font-semibold text-ink"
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
      <svg className="header-stripe" aria-hidden="true" focusable="false">
        <defs>
          <pattern id="header-stripe-pattern" width="224" height="16" patternUnits="userSpaceOnUse">
            {STRIPE_COLORS.map((color, index) => (
              <rect key={color} x={index * STRIPE_SEGMENT} y="0" width={STRIPE_SEGMENT} height="7" fill={color} />
            ))}
            {STRIPE_COLORS.map((color, index) => {
              const tabX = index === 0 ? 4 : index * STRIPE_SEGMENT;
              const tabColor = index === 0 ? STRIPE_COLORS[STRIPE_COLORS.length - 1] : STRIPE_COLORS[index - 1];
              return (
                <g key={`tab-${color}`}>
                  <rect x={tabX - 2.6} y="5.5" width="5.2" height="4" fill={tabColor} />
                  <circle cx={tabX} cy="10.2" r="4.4" fill={tabColor} />
                </g>
              );
            })}
          </pattern>
        </defs>
        <rect width="100%" height="16" fill="url(#header-stripe-pattern)" />
      </svg>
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
