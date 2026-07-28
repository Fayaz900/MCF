"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

interface TeamCardProps {
  name: string;
  role: string;
  bio?: string;
  photo?: string;
  featured?: boolean;
}

const BIO_PREVIEW_LENGTH = 110;

export function TeamCard({
  name,
  role,
  bio,
  photo,
  featured = false,
}: TeamCardProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  const initials = name
    .split(" ")
    .filter((w) => w.length > 1 && !w.endsWith("."))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  const hasLongBio = Boolean(bio && bio.length > BIO_PREVIEW_LENGTH);
  const previewBio = hasLongBio
    ? `${bio!.slice(0, BIO_PREVIEW_LENGTH).trimEnd()}…`
    : bio;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      setOpen(false);
    }
  };

  const modal =
    open && bio && mounted
      ? createPortal(
          <div
            className="fixed inset-0 z-100 flex items-end justify-center bg-mcf-navy/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
            onClick={handleBackdropClick}
            role="dialog"
            aria-modal="true"
            aria-label={`${name} profile`}
          >
            <div
              ref={modalRef}
              className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-4">
                  {photo ? (
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-mcf-navy/5">
                      <Image
                        src={photo}
                        alt={name}
                        fill
                        className="object-cover object-top"
                        sizes="64px"
                      />
                    </div>
                  ) : (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-mcf-navy to-mcf-green font-display text-lg font-bold text-white">
                      {initials}
                    </div>
                  )}
                  <div>
                    <h3 className="font-display text-xl font-semibold text-mcf-navy">
                      {name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-mcf-green">
                      {role}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-full p-2 text-mcf-navy/70 transition hover:bg-mcf-navy/5 hover:text-mcf-navy"
                  aria-label="Close"
                >
                  <X size={20} />
                </button>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-foreground/75">
                {bio}
              </p>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <article
        className={`group flex h-full gap-5 rounded-2xl border border-mcf-navy/8 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-mcf-green/30 hover:shadow-lg hover:shadow-mcf-navy/5 ${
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
          {previewBio ? (
            <p className="mt-2 text-sm leading-relaxed text-foreground/70">
              {previewBio}
            </p>
          ) : null}
          {hasLongBio ? (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="mt-2 text-sm font-semibold text-mcf-green transition hover:underline"
            >
              View more
            </button>
          ) : null}
        </div>
      </article>

      {modal}
    </>
  );
}
