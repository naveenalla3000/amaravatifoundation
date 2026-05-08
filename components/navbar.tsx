"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { navLinks } from "@/data/site";
import { cn } from "@/lib/utils";

import { LinkButton } from "./ui/button";

const primaryNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Education", href: "/education-programs" },
  { label: "Medical Tourism", href: "/medical-tourism" },
  { label: "Impact", href: "/impact-stories" },
  { label: "Contact", href: "/contact" },
];

const secondaryNav = navLinks.filter(
  (item) => !primaryNav.some((primaryItem) => primaryItem.href === item.href),
);

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/92 shadow-[0_12px_34px_-28px_rgba(11,31,58,0.4)] backdrop-blur-xl">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-3.5 lg:px-10 lg:py-4">
        <Link href="/" className="group">
          <p className="font-serif text-[1.7rem] leading-none tracking-tight text-[#0B1F3A] md:text-[1.85rem]">
            Amaravati Foundation
          </p>
          <p className="mt-1 text-[10px] tracking-[0.2em] text-slate-500 transition-colors group-hover:text-[#1D4ED8]">
            A GLOBAL EDUCATIONAL TRUST
          </p>
        </Link>

        <ul className="hidden items-center gap-6 rounded-full border border-slate-200/90 bg-white px-6 py-2.5 lg:flex">
          {primaryNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "text-[13px] font-medium tracking-[0.04em] text-slate-600 transition-colors duration-200 hover:text-[#0B1F3A]",
                  pathname === item.href && "font-semibold text-[#0B1F3A]",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 pl-4 lg:flex">
          <Link
            href="/blog"
            className="text-[13px] font-medium text-slate-600 transition-colors hover:text-[#0B1F3A]"
          >
            Blog
          </Link>
          <Link
            href="/partnerships"
            className="text-[13px] font-medium text-slate-600 transition-colors hover:text-[#0B1F3A]"
          >
            Partnerships
          </Link>
          <LinkButton href="/donate" className="px-5 py-2.5 shadow-[0_12px_24px_-16px_rgba(29,78,216,0.75)]">
            Donate <ArrowUpRight className="ml-1.5 size-4" />
          </LinkButton>
        </div>

        <button
          className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 hover:bg-slate-50 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open ? (
        <div className="border-t border-slate-200 bg-white px-6 py-5 lg:hidden">
          <ul className="space-y-4">
            {[...primaryNav, ...secondaryNav].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "block rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100",
                    pathname === item.href && "bg-[#0B1F3A] text-white hover:bg-[#0B1F3A]",
                  )}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-3">
              <LinkButton href="/donate" className="w-full">
                Donate Now
              </LinkButton>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
