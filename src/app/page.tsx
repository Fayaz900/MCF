import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  HandHeart,
  Scale,
  Users,
} from "lucide-react";
import { DecorativeCircles } from "@/components/DecorativeCircles";
import { EventCard } from "@/components/EventCard";
import { FeaturedEventBanner } from "@/components/FeaturedEventBanner";
import { NewsCard } from "@/components/NewsCard";
import { GalleryGrid } from "@/components/GalleryGrid";
import { ProgrammeCard } from "@/components/ProgrammeCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import {
  about,
  events,
  galleryItems,
  hero,
  highlights,
  leadership,
  newsItems,
  programmes,
  site,
} from "@/data/content";

const stats = [
  { value: "2011", label: "Registered" },
  { value: "35+", label: "Years of leadership" },
  { value: "8+", label: "Key programmes" },
  { value: "Kerala", label: "State-wide reach" },
];

const pillars = [
  {
    icon: BookOpen,
    title: "Education",
    text: "MATE study abroad counselling and career guidance for students.",
  },
  {
    icon: HandHeart,
    title: "Welfare",
    text: "Ladies hostel, SHGs, and minority welfare scheme outreach.",
  },
  {
    icon: Users,
    title: "Community",
    text: "Cultural commemorations, interfaith harmony, and empowerment.",
  },
  {
    icon: Scale,
    title: "Legal Aid",
    text: "Mediation and arbitration cell for accessible dispute resolution.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-mcf-cream">
        <DecorativeCircles />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <div className="intro intro-1">
              <Image
                src="/images/mcf-logo.png"
                alt={`${site.name} logo`}
                width={320}
                height={120}
                priority
                className="h-16 w-auto sm:h-20 lg:h-24"
              />
            </div>
            <p className="intro intro-2 mt-5 font-script text-3xl text-mcf-green sm:text-4xl">
              {site.tagline}
            </p>
            <h1 className="intro intro-3 mt-4 font-display text-4xl font-semibold leading-[1.1] text-mcf-navy sm:text-5xl lg:text-6xl">
              {hero.headline}
              <span className="block text-mcf-green">{hero.subheadline}</span>
            </h1>
            <p className="intro intro-4 mt-6 max-w-lg text-base leading-relaxed text-foreground/70">
              {hero.description}
            </p>
            <div className="intro intro-5 mt-8 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 rounded-full bg-mcf-navy px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-mcf-navy/90 hover:shadow-lg hover:shadow-mcf-navy/25"
              >
                Know More
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-mcf-navy/15 px-6 py-3 text-sm font-semibold text-mcf-navy transition-all duration-300 hover:bg-mcf-navy/5 hover:shadow-md"
              >
                Become a Member
              </Link>
            </div>
          </div>
          <div className="intro-img relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl shadow-mcf-navy/10">
              <Image
                src="/images/hero.jpg"
                alt="Hands united in community support"
                fill
                className="object-cover object-center transition-transform duration-[1.2s] ease-out hover:scale-105"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-mcf-navy/40 via-transparent to-transparent" />
            </div>
            <div className="animate-float absolute -bottom-6 -left-4 rounded-2xl bg-white p-5 shadow-xl sm:-left-8">
              <p className="font-script text-2xl text-mcf-green">{site.motto}</p>
            </div>
          </div>
        </div>
        <div className="relative border-t border-mcf-navy/5 bg-white/60 backdrop-blur-sm">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-10 sm:grid-cols-4 lg:px-8">
            {stats.map((stat, i) => (
              <Reveal
                key={stat.label}
                delay={i * 90}
                className="text-center sm:text-left"
              >
                <p className="font-display text-3xl font-bold text-mcf-navy">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-foreground/60">{stat.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FeaturedEventBanner />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal
              variant="left"
              className="group relative aspect-[4/3] overflow-hidden rounded-3xl"
            >
              <Image
                src="/images/brochure/page-02.png"
                alt="Community unity"
                fill
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </Reveal>
            <Reveal delay={120}>
              <SectionHeading
                eyebrow="About MCF"
                title={site.name}
                description={about.intro}
              />
              <p className="mt-4 text-sm leading-relaxed text-foreground/70">
                {about.invitation}
              </p>
              <Link
                href="/about"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-mcf-green"
              >
                Read our full story
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Our Team"
              title="Meet the leadership"
              description="Guided by experienced professionals and dedicated volunteers committed to community upliftment."
            />
            <Link
              href="/leadership"
              className="shrink-0 text-sm font-semibold text-mcf-green"
            >
              View full team →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {[
              {
                name: leadership.chairman.name,
                role: leadership.chairman.role,
                photo: leadership.chairman.photo,
                detail: leadership.chairman.education,
              },
              {
                name: leadership.generalSecretary.name,
                role: leadership.generalSecretary.role,
                photo: leadership.generalSecretary.photo,
              },
            ].map((member, i) => (
              <Reveal
                key={member.name}
                delay={i * 120}
                className="group flex items-center gap-5 rounded-2xl border border-mcf-navy/8 bg-mcf-cream/40 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-mcf-green/30 hover:shadow-lg hover:shadow-mcf-navy/5 sm:gap-6 sm:p-6"
              >
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-mcf-navy/10 to-mcf-mint/20 sm:h-28 sm:w-28">
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    sizes="112px"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-mcf-green">
                    {member.role}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-mcf-navy">
                    {member.name}
                  </h3>
                  {"detail" in member && member.detail && (
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground/65">
                      {member.detail}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mcf-navy py-20 text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Our Vision"
              title={site.motto}
              description={about.vision}
              light
              align="center"
            />
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, i) => (
              <Reveal
                key={pillar.title}
                delay={i * 100}
                variant="zoom"
                className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-mcf-mint/40 hover:bg-white/10"
              >
                <pillar.icon
                  className="mb-4 text-mcf-mint transition-transform duration-300 group-hover:scale-110"
                  size={28}
                />
                <h3 className="font-display text-lg font-semibold">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {pillar.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Our Programmes"
              title="Works that touch lives"
              description="From education to women's welfare, legal mediation to pilgrimage services — MCF serves the community across multiple fronts."
            />
            <Link
              href="/programmes"
              className="shrink-0 text-sm font-semibold text-mcf-green"
            >
              View all programmes →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {programmes.map((programme, i) => (
              <Reveal key={programme.id} delay={(i % 2) * 120}>
                <ProgrammeCard {...programme} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="Initiatives"
            title="Highlights of our work"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {highlights.map((item, i) => (
              <Reveal
                key={item}
                delay={(i % 2) * 80}
                className="flex gap-3 rounded-xl border border-mcf-navy/8 bg-mcf-cream/50 p-4 transition-colors duration-300 hover:border-mcf-green/30"
              >
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-mcf-green" />
                <p className="text-sm leading-relaxed text-foreground/75">
                  {item}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Gallery"
              title="Moments from our activities"
              description="A visual record of key meetings, public initiatives, and community engagement."
            />
            {galleryItems.length > 4 && (
              <Link
                href="/gallery"
                className="shrink-0 text-sm font-semibold text-mcf-green"
              >
                View full gallery →
              </Link>
            )}
          </div>
          <GalleryGrid items={galleryItems.slice(0, 4)} />
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="Events"
            title="Cultural & commemorative programmes"
            description="Honoring leaders, writers, and thinkers who shaped our nation and culture."
          />
          <div className="mt-12 space-y-8">
            {events.slice(0, 2).map((event) => (
              <Reveal key={event.id}>
                <EventCard {...event} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mcf-cream py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="MCF in News"
              title="Featured in leading publications"
            />
            <Link href="/news" className="text-sm font-semibold text-mcf-green">
              All press coverage →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {newsItems.slice(0, 3).map((item, i) => (
              <Reveal key={item.headline} delay={i * 100}>
                <NewsCard {...item} />
              </Reveal>
            ))}
          </div>
          <Reveal
            variant="zoom"
            className="mt-10 overflow-hidden rounded-2xl border border-mcf-navy/8"
          >
            <Image
              src="/images/brochure/page-08.png"
              alt="MCF newspaper coverage collage"
              width={1400}
              height={900}
              className="h-auto w-full object-cover"
            />
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-mcf-green py-20">
        <DecorativeCircles className="opacity-40" />
        <Reveal className="relative mx-auto max-w-3xl px-5 text-center lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            Join us in building a self-sufficient community
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/85">
            {about.membership}
          </p>
          <Link
            href="/contact"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-mcf-green transition-all duration-300 hover:bg-white/95 hover:shadow-lg"
          >
            Contact Us
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
