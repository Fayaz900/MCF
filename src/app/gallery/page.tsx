import { GalleryGrid } from "@/components/GalleryGrid";
import { SectionHeading } from "@/components/SectionHeading";
import { galleryItems, site } from "@/data/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Photo gallery of events, meetings, and community activities by ${site.name}.`,
};

export default function GalleryPage() {
  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Gallery"
          title="Moments from our activities"
          description="A visual record of key meetings, public initiatives, and community engagement."
        />
        <div className="mt-12">
          <GalleryGrid items={galleryItems} />
        </div>
      </div>
    </div>
  );
}
