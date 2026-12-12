import Image from "next/image";

const images = [
  { src: "/images/agency/agency_5.png", alt: "A desk with code open on a wide monitor", span: "col-span-2 md:col-span-6" },
  { src: "/images/agency/agency_2.png", alt: "A mood board with colour swatches and references", span: "md:col-span-3" },
  { src: "/images/agency/agency_4.png", alt: "Gold foil logo on a black leather cover", span: "md:col-span-3" },
];

export default function AgencyHero() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-16 pt-10 md:px-8 md:pb-24 md:pt-16">
      <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
        A people-first digital studio that builds with heart.
      </h1>
      <div className="mt-10 grid grid-cols-2 gap-4 md:mt-14 md:grid-cols-12">
        {images.map((image) => (
          <div key={image.src} className={`relative h-48 overflow-hidden rounded-2xl bg-mist md:h-80 ${image.span}`}>
            <Image src={image.src} alt={image.alt} fill priority sizes="(max-width: 768px) 100vw, 600px" className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
