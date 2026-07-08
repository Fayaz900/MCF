import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/content";

interface LogoProps {
  className?: string;
  light?: boolean;
}

export function Logo({ className = "", light = false }: LogoProps) {
  return (
    <Link href="/" className={`group flex items-center gap-3 ${className}`}>
      <span
        className={`inline-flex items-center rounded-lg transition-transform duration-300 group-hover:scale-[1.03] ${
          light ? "bg-white px-2.5 py-1.5 shadow-sm" : ""
        }`}
      >
        <Image
          src="/images/mcf-logo.png"
          alt={`${site.name} logo`}
          width={112}
          height={42}
          priority
          className="h-9 w-auto"
        />
      </span>
      <span className="hidden sm:block">
        <span
          className={`block text-[10px] font-medium uppercase tracking-widest ${
            light ? "text-white/70" : "text-mcf-navy/60"
          }`}
        >
          Regn. {site.registration}
        </span>
        <span
          className={`block text-sm font-semibold leading-tight ${
            light ? "text-white" : "text-mcf-navy"
          }`}
        >
          {site.shortName}
        </span>
      </span>
    </Link>
  );
}
