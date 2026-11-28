/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { CtaBand } from "@/components/sections";
import { FIELD_PHOTOS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos from AHDAI's work with communities in Northern Nigeria.",
};

const EXTRA = [
  { img: "children/nursery-classroom.jpg", alt: "Young pupils in a nursery classroom in Yobe State" },
  { img: "children/children-playing.jpg", alt: "Children playing together under trees in Potiskum, Yobe State" },
  { img: "children/children-yellow.jpg", alt: "Children in matching yellow outfits playing outdoors in Yobe State" },
];

export default function GalleryPage() {
  const photos = [...FIELD_PHOTOS, ...EXTRA];
  return (
    <>
      <PageHero
        eyebrow="Our highlight"
        title={
          <>
            Our work, <span className="serif-it">in pictures.</span>
          </>
        }
        lede="Moments from the field: community clean-ups, our team and the children and families we stand with."
        img="field/cleanup-street.jpg"
        pos="50% 55%"
        crumbs={[{ label: "Our Highlight" }, { label: "Gallery" }]}
      />
      <section>
        <div className="wrap section-pad">
          <div className="gallery-grid">
            {photos.map((p) => (
              <figure key={p.img}>
                <img src={`/assets/${p.img}`} alt={p.alt} loading="lazy" />
                <figcaption>{p.alt}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
