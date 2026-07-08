import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { navLinks, site } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t border-mcf-navy/10 bg-mcf-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-md font-script text-2xl text-mcf-mint">
            {site.tagline}
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
            Registered under Travancore-Kochi Charitable Societies Act 1955.
            Serving communities across Kerala since {site.registeredYear}.
          </p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-mcf-mint">
            Quick Links
          </h3>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/70 transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-mcf-mint">
            Contact
          </h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-mcf-mint" />
              <span>{site.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone size={16} className="shrink-0 text-mcf-mint" />
              <a href={`tel:${site.phone}`} className="hover:text-white">
                {site.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail size={16} className="shrink-0 text-mcf-mint" />
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
