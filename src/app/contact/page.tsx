import { Mail, MapPin, Phone } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { about, site } from "@/data/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name}. Join as a member or reach out for programme enquiries.`,
};

export default function ContactPage() {
  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Get in touch with MCF"
          description="We welcome membership enquiries, programme collaborations, and community partnerships."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-2xl border border-mcf-navy/8 bg-white p-6">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-mcf-green/10 text-mcf-green">
                  <MapPin size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-mcf-navy">Address</h3>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/70">
                    {site.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-mcf-navy/8 bg-white p-6">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-mcf-green/10 text-mcf-green">
                  <Phone size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-mcf-navy">Phone</h3>
                  <a
                    href={`tel:${site.phone}`}
                    className="mt-1 block text-sm text-foreground/70 hover:text-mcf-green"
                  >
                    {site.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-mcf-navy/8 bg-white p-6">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-mcf-green/10 text-mcf-green">
                  <Mail size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-mcf-navy">Email</h3>
                  <a
                    href={`mailto:${site.email}`}
                    className="mt-1 block text-sm text-foreground/70 hover:text-mcf-green"
                  >
                    {site.email}
                  </a>
                  <p className="mt-1 text-xs text-foreground/50">
                    {site.website}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-mcf-navy p-6 text-white">
              <h3 className="font-display text-lg font-semibold">
                Become a Member
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                {about.membership}
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-mcf-navy/8 bg-white p-8">
            <h3 className="font-display text-xl font-semibold text-mcf-navy">
              Send us a message
            </h3>
            <p className="mt-2 text-sm text-foreground/60">
              Fill out the form and we&apos;ll get back to you.
            </p>
            <form
              action={`mailto:${site.email}`}
              method="post"
              encType="text/plain"
              className="mt-8 space-y-5"
            >
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-medium text-mcf-navy"
                >
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full rounded-xl border border-mcf-navy/15 bg-mcf-cream/50 px-4 py-3 text-sm outline-none transition focus:border-mcf-green focus:ring-2 focus:ring-mcf-green/20"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-mcf-navy"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-xl border border-mcf-navy/15 bg-mcf-cream/50 px-4 py-3 text-sm outline-none transition focus:border-mcf-green focus:ring-2 focus:ring-mcf-green/20"
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="mb-1.5 block text-sm font-medium text-mcf-navy"
                >
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="w-full rounded-xl border border-mcf-navy/15 bg-mcf-cream/50 px-4 py-3 text-sm outline-none transition focus:border-mcf-green focus:ring-2 focus:ring-mcf-green/20"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-mcf-navy"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full resize-none rounded-xl border border-mcf-navy/15 bg-mcf-cream/50 px-4 py-3 text-sm outline-none transition focus:border-mcf-green focus:ring-2 focus:ring-mcf-green/20"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-mcf-green py-3.5 text-sm font-semibold text-white transition hover:bg-mcf-green/90"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
