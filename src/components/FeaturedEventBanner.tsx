import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { featuredEvent } from "@/data/content";

export function FeaturedEventBanner() {
  return (
    <section className="relative overflow-hidden bg-mcf-navy text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-mcf-green/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-28 -left-16 h-80 w-80 rounded-full bg-mcf-lavender/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full bg-mcf-green px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white">
            {featuredEvent.badge}
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            {featuredEvent.title}
          </h2>
        </Reveal>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
          <Reveal variant="left">
            <figure className="overflow-hidden rounded-3xl bg-white p-3 shadow-2xl shadow-black/30 sm:p-4">
              <div className="relative mx-auto aspect-3/4 w-full max-w-xl overflow-hidden rounded-2xl bg-white">
                <Image
                  src={featuredEvent.image}
                  alt={featuredEvent.title}
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 95vw, 560px"
                  priority
                />
              </div>
              <figcaption className="mt-3 px-1 text-center text-xs text-mcf-navy/60 sm:text-sm">
                Official event poster — Muslim Women Entrepreneurs&apos; Meet
                2026, Kochi
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={120}>
            <p className="text-base leading-relaxed text-white/80">
              {featuredEvent.description}
            </p>

            <dl className="mt-8 grid gap-4">
              <div className="flex gap-3 rounded-2xl bg-white/8 px-4 py-3">
                <CalendarDays
                  className="mt-0.5 shrink-0 text-mcf-mint"
                  size={20}
                />
                <div>
                  <dt className="text-xs uppercase tracking-wider text-white/50">
                    Date
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-white">
                    {featuredEvent.date}
                  </dd>
                </div>
              </div>
              <div className="flex gap-3 rounded-2xl bg-white/8 px-4 py-3">
                <Clock3 className="mt-0.5 shrink-0 text-mcf-mint" size={20} />
                <div>
                  <dt className="text-xs uppercase tracking-wider text-white/50">
                    Time
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-white">
                    {featuredEvent.time}
                  </dd>
                </div>
              </div>
              <div className="flex gap-3 rounded-2xl bg-white/8 px-4 py-3">
                <MapPin className="mt-0.5 shrink-0 text-mcf-mint" size={20} />
                <div>
                  <dt className="text-xs uppercase tracking-wider text-white/50">
                    Venue
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-white">
                    {featuredEvent.venue}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-8 space-y-2 border-t border-white/15 pt-6 text-sm text-white/80">
              <p>
                <span className="font-semibold text-mcf-mint">
                  Inauguration:
                </span>{" "}
                {featuredEvent.inauguration}
              </p>
              <p>
                <span className="font-semibold text-mcf-mint">
                  Presidential Address:
                </span>{" "}
                {featuredEvent.presidential}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`tel:${featuredEvent.contact}`}
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-mcf-navy transition hover:bg-white/95"
              >
                <Phone size={16} />
                Call {featuredEvent.contact}
              </a>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Enquire with MCF
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
