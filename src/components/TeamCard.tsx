interface TeamCardProps {
  name: string;
  role: string;
  bio: string;
  featured?: boolean;
}

export function TeamCard({ name, role, bio, featured = false }: TeamCardProps) {
  const initials = name
    .split(" ")
    .filter((w) => w.length > 1 && !w.endsWith("."))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <article
      className={`group rounded-2xl border border-mcf-navy/8 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-mcf-green/30 hover:shadow-lg hover:shadow-mcf-navy/5 ${
        featured ? "lg:col-span-2 lg:flex lg:gap-8" : ""
      }`}
    >
      <div
        className={`flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-mcf-navy to-mcf-green font-display text-2xl font-bold text-white transition-transform duration-300 group-hover:scale-105 ${
          featured ? "h-28 w-28" : "mb-4 h-16 w-16 text-lg"
        }`}
      >
        {initials}
      </div>
      <div className={featured ? "mt-0" : ""}>
        <h3 className="font-display text-lg font-semibold text-mcf-navy">
          {name}
        </h3>
        <p className="mt-1 text-sm font-medium text-mcf-green">{role}</p>
        <p className="mt-3 text-sm leading-relaxed text-foreground/70">
          {bio}
        </p>
      </div>
    </article>
  );
}
