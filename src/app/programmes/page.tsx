import Image from "next/image";
import { EventCard } from "@/components/EventCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import {
  azadCommemoration,
  events,
  ladiesHostelGallery,
  mediationGallery,
  programmes,
  site,
  umrahGallery,
} from "@/data/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Programmes",
  description: `Explore programmes and initiatives by ${site.name} — education, welfare, legal aid, and more.`,
};

export default function ProgrammesPage() {
  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Programmes"
          title="Our works & services"
          description="From study abroad counselling to women's hostel, mediation services to Umrah packages — MCF serves the community holistically."
        />

        <div className="mt-12 space-y-16">
          {programmes.map((programme, index) => (
            <article
              key={programme.id}
              className={`grid items-center gap-8 lg:grid-cols-2 ${
                index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <Reveal
                variant={index % 2 === 1 ? "up" : "left"}
                className="space-y-4"
              >
                <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg">
                  <Image
                    src={programme.image}
                    alt={programme.title}
                    fill
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                {"detailsHeading" in programme && programme.detailsHeading && (
                  <h3 className="text-center font-display text-2xl font-semibold text-mcf-navy">
                    {programme.detailsHeading}
                  </h3>
                )}
              </Reveal>
              <Reveal delay={120}>
                {"logo" in programme && programme.logo ? (
                  <Image
                    src={programme.logo}
                    alt={`${programme.title} logo`}
                    width={280}
                    height={100}
                    className="mb-4 h-14 w-auto object-contain object-left sm:h-16"
                  />
                ) : null}
                <p className="text-xs font-semibold uppercase tracking-wider text-mcf-green">
                  {programme.subtitle}
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-mcf-navy sm:text-3xl">
                  {programme.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-foreground/75">
                  {programme.description}
                </p>
                <p className="mt-3 text-base leading-relaxed text-foreground/65">
                  {programme.details}
                </p>
                {programme.cta && (
                  <p className="mt-4 font-script text-2xl text-mcf-green">
                    {programme.cta}
                  </p>
                )}
                {programme.id === "ladies-hostel" && (
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {ladiesHostelGallery.map((img) => (
                      <div
                        key={img.src}
                        className="group/thumb relative aspect-[4/3] overflow-hidden rounded-xl border border-mcf-navy/8 shadow-sm"
                      >
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          className="object-cover transition-transform duration-500 group-hover/thumb:scale-110"
                          sizes="(max-width: 640px) 45vw, 240px"
                        />
                      </div>
                    ))}
                  </div>
                )}
                {programme.id === "mediation" && (
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {mediationGallery.map((img) => (
                      <div
                        key={img.src}
                        className="group/thumb relative aspect-[4/3] overflow-hidden rounded-xl border border-mcf-navy/8 shadow-sm"
                      >
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          className="object-cover transition-transform duration-500 group-hover/thumb:scale-110"
                          sizes="(max-width: 640px) 45vw, 240px"
                        />
                      </div>
                    ))}
                  </div>
                )}
                {programme.id === "umrah" && (
                  <div className="mt-5 grid grid-cols-3 gap-3">
                    {umrahGallery.map((img) => (
                      <div
                        key={img.src}
                        className="group/thumb relative aspect-[4/3] overflow-hidden rounded-xl border border-mcf-navy/8 shadow-sm"
                      >
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          className="object-cover transition-transform duration-500 group-hover/thumb:scale-110"
                          sizes="(max-width: 640px) 30vw, 160px"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </Reveal>
            </article>
          ))}
        </div>

        <div className="mt-24">
          <Reveal>
            <SectionHeading
              eyebrow="Cultural Programme"
              title={azadCommemoration.title}
              description={azadCommemoration.description}
            />
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {azadCommemoration.gallery.map((item, index) => (
              <Reveal key={item.src} delay={index * 80}>
                <figure className="group overflow-hidden rounded-2xl border border-mcf-navy/8 bg-white shadow-sm">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-sm leading-relaxed text-foreground/75">
                    {item.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-24">
          <SectionHeading
            eyebrow="Events & Activities"
            title="Cultural commemorations & inaugurations"
          />
          <div className="mt-12 space-y-8">
            {events.map((event) => (
              <Reveal key={event.id}>
                <EventCard {...event} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
