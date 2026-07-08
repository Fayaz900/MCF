import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { about, highlights, site } from "@/data/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${site.name} — registered in ${site.registeredYear} under the Travancore-Kochi Charitable Societies Act.`,
};

export default function AboutPage() {
  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="About Us"
          title="Reaching Out, Touching Lives"
          description="A volunteer-led charitable organization dedicated to uplifting underprivileged communities across Kerala."
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <Reveal className="space-y-6 text-sm leading-relaxed text-foreground/75">
            <p>{about.intro}</p>
            <p>{about.invitation}</p>
            <p className="font-medium text-mcf-navy">{about.membership}</p>
          </Reveal>
          <Reveal
            variant="left"
            delay={120}
            className="group relative aspect-[4/3] overflow-hidden rounded-3xl"
          >
            <Image
              src="/images/brochure/page-02.png"
              alt="MCF community"
              fill
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </Reveal>
        </div>

        <Reveal
          variant="zoom"
          className="mt-20 rounded-3xl bg-mcf-navy p-8 text-white sm:p-12"
        >
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            Our Vision
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/80">
            {about.vision}
          </p>
        </Reveal>

        <div className="mt-20">
          <SectionHeading
            eyebrow="What We Do"
            title="Highlights of this initiative"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {highlights.map((item, i) => (
              <Reveal
                key={item}
                delay={(i % 2) * 80}
                className="group flex gap-4 rounded-2xl border border-mcf-navy/8 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-mcf-green/30 hover:shadow-md"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mcf-green/10 text-sm font-bold text-mcf-green transition-transform duration-300 group-hover:scale-110">
                  {i + 1}
                </span>
                <p className="text-sm leading-relaxed text-foreground/75">
                  {item}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-20 grid gap-6 sm:grid-cols-3">
          {[
            {
              label: "Registration",
              value: site.registration,
              sub: "Travancore-Kochi Charitable Societies Act 1955",
            },
            {
              label: "Established",
              value: String(site.registeredYear),
              sub: "Serving Kerala for over a decade",
            },
            {
              label: "Head Office",
              value: "Kochi",
              sub: "Mather Square, Opp. North Railway Station",
            },
          ].map((item, i) => (
            <Reveal
              key={item.label}
              delay={i * 100}
              variant="zoom"
              className="rounded-2xl border border-mcf-navy/8 bg-mcf-cream p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-mcf-green">
                {item.label}
              </p>
              <p className="mt-2 font-display text-2xl font-bold text-mcf-navy">
                {item.value}
              </p>
              <p className="mt-2 text-xs text-foreground/60">{item.sub}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
