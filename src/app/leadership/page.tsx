import Image from "next/image";
import { LeadershipFeature } from "@/components/LeadershipFeature";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { TeamCard } from "@/components/TeamCard";
import { advisoryBoard, leadership, site } from "@/data/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Leadership",
  description: `Meet the leadership team and advisory board of ${site.name}.`,
};

export default function LeadershipPage() {
  const {
    chairman,
    generalSecretary,
    viceChairpersons,
    treasurer,
    chiefEditor,
    directorOfMedia,
    secretaries,
  } = leadership;

  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Leadership"
          title="Our guiding team"
          description="Dedicated volunteers and professionals leading MCF's mission across Kerala and beyond."
        />

        <LeadershipFeature
          chairman={chairman}
          generalSecretary={generalSecretary}
        />

        <div className="mt-20">
          <SectionHeading
            eyebrow="State Committee"
            title="Office bearers"
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {[
              ...viceChairpersons,
              treasurer,
              chiefEditor,
              directorOfMedia,
              ...secretaries,
            ].map((member, i) => (
              <Reveal key={member.name} delay={(i % 2) * 100} className="h-full">
                <TeamCard
                  name={member.name}
                  role={member.role}
                  bio={member.bio}
                  photo={
                    "photo" in member && typeof member.photo === "string"
                      ? member.photo
                      : undefined
                  }
                />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <SectionHeading
            eyebrow="Advisory Board"
            title="Distinguished advisors"
            description="Leaders from law, medicine, academia, and public service guiding MCF's strategic direction."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {advisoryBoard.map((member, i) => (
              <Reveal
                key={member.name}
                delay={(i % 2) * 100}
                className="group rounded-2xl border border-mcf-navy/8 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-mcf-green/30 hover:shadow-lg hover:shadow-mcf-navy/5"
              >
                <h3 className="font-display text-lg font-semibold text-mcf-navy">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-mcf-green">
                  {member.title}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/70">
                  {member.bio}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal
          variant="zoom"
          className="mt-16 overflow-hidden rounded-3xl"
        >
          <Image
            src="/images/brochure/page-03.png"
            alt="MCF inauguration event"
            width={1400}
            height={700}
            className="h-auto w-full object-cover"
          />
        </Reveal>
      </div>
    </div>
  );
}
