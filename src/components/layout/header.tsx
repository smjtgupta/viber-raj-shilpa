"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/meditation", label: "Meditation" },
  { href: "/jyotisha", label: "Jyotisha" },
  { href: "/yoga", label: "Yoga" },
  { href: "/book", label: "Book" },
  { href: "/vedic-wisdom", label: "Teachings" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-paper/94 backdrop-blur-md border-b border-line/80">
      <div className="max-w-[1180px] mx-auto px-5 py-4 flex items-center justify-between gap-5">
        <Link
          href="/"
          className="text-lg tracking-wider uppercase font-serif"
        >
          Raj &amp; Shilpa Mehta
        </Link>

        <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-2 text-sm font-sans text-ink hover:text-accent transition-colors rounded-lg"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          className="md:hidden p-2 text-ink"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav
          className="md:hidden border-t border-line px-5 py-4 bg-paper flex flex-col gap-2"
          aria-label="Mobile navigation"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-2 text-base font-sans text-ink hover:text-accent transition-colors"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
