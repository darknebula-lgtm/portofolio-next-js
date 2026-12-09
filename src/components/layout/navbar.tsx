"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import BrandLogo from "@/components/brand-logo";

const navLinks = [
  { label: "Tentang", href: "/#about" },
  { label: "Keahlian", href: "/#skills" },
  { label: "Proyek", href: "/#projects" },
  { label: "Proses", href: "/#process" },
  { label: "Kredensial", href: "/#credentials" },
  { label: "Kontak", href: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-100/90 bg-white/90 backdrop-blur-md">
      <nav className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6">
        <BrandLogo variant="light" />

        {/* Desktop menu */}
        <ul className="hidden items-center gap-7 text-[13px] font-medium text-neutral-500 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="whitespace-nowrap transition-colors hover:text-neutral-900"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/#contact"
          className="hidden shrink-0 whitespace-nowrap items-center gap-2 rounded-lg bg-neutral-900 px-4 py-2.5 text-xs font-medium text-white shadow-sm transition hover:bg-neutral-800 lg:inline-flex"
        >
          Let&apos;s Work Together
          <ArrowRight size={14} />
        </Link>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          className="rounded-lg p-2 text-neutral-700 transition hover:bg-neutral-100 lg:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu drawer */}
      {open && (
        <div className="border-t border-neutral-100 bg-white px-6 py-4 lg:hidden">
          <ul className="space-y-1 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-2 py-2.5 font-medium text-neutral-600 transition hover:bg-neutral-50 hover:text-neutral-900"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/#contact"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800"
          >
            Let&apos;s Work Together
            <ArrowRight size={15} />
          </Link>
        </div>
      )}
    </header>
  );
}
