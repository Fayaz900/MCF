import Image from "next/image";
import { NewsCard } from "@/components/NewsCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { newsItems, site } from "@/data/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "In the News",
  description: `Press coverage and media mentions of ${site.name} in leading Malayalam publications.`,
};

const categories = [...new Set(newsItems.map((n) => n.category))];

export default function NewsPage() {
  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Press & Media"
          title="MCF in the News"
          description="Featured in Malayala Manorama, Madhyamam, Kerala Kaumudi, and other leading publications for our community work, cultural events, and social advocacy."
        />

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <span
              key={cat}
              className="rounded-full bg-mcf-navy/5 px-4 py-1.5 text-xs font-medium text-mcf-navy"
            >
              {cat}
            </span>
          ))}
        </div>

        <Reveal
          variant="zoom"
          className="mt-10 overflow-hidden rounded-3xl border border-mcf-navy/8 shadow-sm"
        >
          <Image
            src="/images/brochure/page-08.png"
            alt="MCF newspaper coverage"
            width={1400}
            height={900}
            className="h-auto w-full"
            priority
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {newsItems.map((item, i) => (
            <Reveal key={item.headline} delay={(i % 3) * 90}>
              <NewsCard {...item} />
            </Reveal>
          ))}
        </div>

        <div className="mt-16 rounded-2xl bg-mcf-cream p-8 text-center">
          <p className="font-display text-lg font-semibold text-mcf-navy">
            Standing against extremism, promoting self-sufficiency
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-foreground/70">
            MCF has consistently advocated for a moderate, progressive Muslim
            community — opposing radicalism, promoting education, and fostering
            interfaith harmony through meaningful cultural exchanges.
          </p>
        </div>
      </div>
    </div>
  );
}
