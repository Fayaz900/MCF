import Image from "next/image";

interface EventCardProps {
  title: string;
  description: string;
  highlights: string[];
  image: string;
}

export function EventCard({
  title,
  description,
  highlights,
  image,
}: EventCardProps) {
  return (
    <article className="grid gap-6 overflow-hidden rounded-2xl border border-mcf-navy/8 bg-white lg:grid-cols-2">
      <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[280px]">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover object-top"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>
      <div className="flex flex-col justify-center p-6 lg:p-8">
        <h3 className="font-display text-xl font-semibold text-mcf-navy sm:text-2xl">
          {title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-foreground/70">
          {description}
        </p>
        <ul className="mt-4 space-y-2">
          {highlights.map((item) => (
            <li
              key={item}
              className="flex gap-2 text-sm text-foreground/65 before:mt-2 before:h-1 before:w-1 before:shrink-0 before:rounded-full before:bg-mcf-green"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
