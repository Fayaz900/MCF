import Image from "next/image";

interface TeamCardProps {
  name: string;
  role: string;
  photo?: string;
  featured?: boolean;
}

export function TeamCard({
  name,
  role,
  photo,
  featured = false,
}: TeamCardProps) {
  const initials = name
    .split(" ")
    .filter((w) => w.length > 1 && !w.endsWith("."))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <article
      className={`group flex h-full items-center gap-5 rounded-2xl border border-mcf-navy/8 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-mcf-green/30 hover:shadow-lg hover:shadow-mcf-navy/5 ${
        featured ? "lg:col-span-2" : ""
      }`}
    >
      {photo ? (
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-mcf-navy/5 transition-transform duration-300 group-hover:scale-105">
          <Image
            src={photo}
            alt={name}
            fill
            className="object-cover object-top"
            sizes="80px"
          />
        </div>
      ) : (
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-mcf-navy to-mcf-green font-display text-xl font-bold text-white transition-transform duration-300 group-hover:scale-105">
          {initials}
        </div>
      )}
      <div className="min-w-0">
        <h3 className="font-display text-lg font-semibold text-mcf-navy">
          {name}
        </h3>
        <p className="mt-1 text-sm font-medium text-mcf-green">{role}</p>
      </div>
    </article>
  );
}
