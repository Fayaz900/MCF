import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ProgrammeCardProps {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  logo?: string;
  accent: "navy" | "green";
  href?: string;
}

export function ProgrammeCard({
  title,
  subtitle,
  description,
  image,
  logo,
  accent,
  href = "/programmes",
}: ProgrammeCardProps) {
  const accentColor = accent === "green" ? "bg-mcf-green" : "bg-mcf-navy";

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-mcf-navy/8 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-mcf-navy/10">
      <div className="relative aspect-16/10 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover object-top transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-linear-to-t from-mcf-navy/60 to-transparent" />
        <span
          className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold text-white ${accentColor}`}
        >
          {subtitle}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        {logo ? (
          <Image
            src={logo}
            alt={`${title} logo`}
            width={220}
            height={80}
            className="mb-4 h-12 w-auto object-contain object-left sm:h-14"
          />
        ) : null}
        <h3 className="font-display text-xl font-semibold text-mcf-navy">
          {title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/70">
          {description}
        </p>
        <Link
          href={href}
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-mcf-green transition hover:gap-2"
        >
          Learn more <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}
