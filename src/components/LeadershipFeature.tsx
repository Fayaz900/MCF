"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "./Reveal";

type Chairman = {
  name: string;
  role: string;
  education: string;
  photo: string;
  roles: string[];
  bio: string;
  contact: string;
};

type GeneralSecretary = {
  name: string;
  role: string;
  photo: string;
  bio: string;
};

const cardClass =
  "group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-mcf-navy/8 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-mcf-navy/5 sm:p-8";

const badgeClass =
  "inline-block rounded-full bg-mcf-green/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-mcf-green";

const photoWrap =
  "relative h-40 w-32 shrink-0 overflow-hidden rounded-2xl bg-mcf-navy/5 ring-1 ring-mcf-navy/10";

const photoImg =
  "object-cover object-top transition-transform duration-500 group-hover:scale-105";

export function LeadershipFeature({
  chairman,
  generalSecretary,
}: {
  chairman: Chairman;
  generalSecretary: GeneralSecretary;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-2">
      <Reveal variant="left" className="flex">
        <article className={cardClass}>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className={photoWrap}>
              <Image
                src={chairman.photo}
                alt={chairman.name}
                fill
                className={photoImg}
                sizes="128px"
                priority
              />
            </div>
            <div>
              <span className={badgeClass}>{chairman.role}</span>
              <h2 className="mt-3 font-display text-2xl font-semibold text-mcf-navy">
                {chairman.name}
              </h2>
              <p className="mt-1 text-sm text-foreground/60">
                {chairman.education}
              </p>
            </div>
          </div>

          <div
            className={`grid transition-all duration-500 ease-in-out ${
              open
                ? "mt-6 grid-rows-[1fr] border-t border-mcf-navy/8 pt-6 opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <ul className="space-y-2">
                {chairman.roles.map((role) => (
                  <li
                    key={role}
                    className="flex gap-2.5 text-sm text-foreground/70"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mcf-green" />
                    {role}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-foreground/70">
                {chairman.bio}
              </p>
              <p className="mt-4 rounded-xl bg-mcf-cream px-4 py-3 text-xs text-foreground/60">
                {chairman.contact}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold text-mcf-green transition hover:gap-2"
          >
            {open ? "View less" : "View more"}
            <ChevronDown
              size={16}
              className={`transition-transform duration-300 ${
                open ? "rotate-180" : ""
              }`}
            />
          </button>
        </article>
      </Reveal>

      <Reveal delay={140} className="flex">
        <article className={cardClass}>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className={photoWrap}>
              <Image
                src={generalSecretary.photo}
                alt={generalSecretary.name}
                fill
                className={photoImg}
                sizes="128px"
              />
            </div>
            <div>
              <span className={badgeClass}>{generalSecretary.role}</span>
              <h2 className="mt-3 font-display text-2xl font-semibold text-mcf-navy">
                {generalSecretary.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-foreground/70">
                {generalSecretary.bio}
              </p>
            </div>
          </div>

          <div className="mt-auto grid grid-cols-3 gap-3 border-t border-mcf-navy/8 pt-6 text-center">
            {[
              { value: "State", label: "Co-ordinator" },
              { value: "Kannur", label: "Based in" },
              { value: "Social", label: "Worker" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl bg-mcf-cream px-2 py-3">
                <p className="font-display text-lg font-bold text-mcf-navy">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[11px] text-foreground/55">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </article>
      </Reveal>
    </div>
  );
}
