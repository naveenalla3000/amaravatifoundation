import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { navLinks } from "@/data/site";

import { LinkButton } from "./ui/button";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#0B1F3A] text-slate-200">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-16 lg:grid-cols-4 lg:px-10">
        <div className="space-y-5">
          <h3 className="font-serif text-2xl text-white">Amaravati Foundation</h3>
          <p className="text-sm text-slate-300">
            A global education and health trust enabling dignity, mobility, and access through measurable impact.
          </p>
          <LinkButton href="/donate" className="w-fit">
            Support Our Mission
          </LinkButton>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A227]">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {navLinks.slice(1).map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-4 text-sm">
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A227]">Contact</h4>
          <p className="flex items-center gap-2">
            <MapPin size={16} /> Amaravati Foundation, Hyderabad, India
          </p>
          <p className="flex items-center gap-2">
            <Mail size={16} /> connect@amaravatifoundation.org
          </p>
          <p className="flex items-center gap-2">
            <Phone size={16} /> +91 98765 43210
          </p>
        </div>
        <div className="space-y-4">
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A227]">Newsletter</h4>
          <p className="text-sm text-slate-300">Receive impact reports, opportunities, and partnership insights.</p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="w-full rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white placeholder:text-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227]"
            />
            <button className="rounded-full bg-[#C9A227] px-4 py-2 text-sm font-semibold text-[#0B1F3A]">Join</button>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-6 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Amaravati Foundation. All rights reserved.
      </div>
    </footer>
  );
}
