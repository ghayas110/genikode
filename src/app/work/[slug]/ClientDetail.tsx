import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import TextCover from "@/components/TextCover";
import { projectsData } from "./data";

const isMockup = (src: string) => src === "/images/bliq.png" || src === "/images/welab.png";

export default function ClientDetail({ slug }: { slug: string }) {
  const project = projectsData[slug] || projectsData["digitalbank"]; // Fallback

  const story: { heading: string; text: string }[] = project.sections ?? [
    { heading: "How it started", text: project.howWeStarted },
    { heading: "The mission", text: project.mission },
    { heading: "The client's problem", text: project.clientProblem },
    { heading: "The challenges", text: project.challenges },
  ];

  return (
    <main>
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-8 md:px-8 md:pb-24 md:pt-12">
        <nav aria-label="Breadcrumb" className="text-sm text-quiet">
          <Link href="/" className="hover:text-brand">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/work" className="hover:text-brand">Work</Link>
          <span className="mx-2">/</span>
          <span className="text-ink">{project.title}</span>
        </nav>

        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-6xl">{project.title}</h1>
            <p className="mt-3 text-lg text-body md:text-xl">{project.category}</p>
            {project.demo ? (
              <p className="mt-5 max-w-2xl rounded-xl border border-line bg-surface px-4 py-3 text-body">
                <span className="font-semibold text-ink">Demo project.</span> Not a client build. It shows how I would design this kind of system.
              </p>
            ) : null}
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-primary">Get a free quote</Link>
            {project.liveUrl ? (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                Visit site
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>

        <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-brand-soft md:aspect-[2/1]">
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title}, ${project.category}`}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1216px"
              className={isMockup(project.image) ? "object-contain p-6 md:p-12" : `object-cover ${project.focus ?? "object-center"}`}
            />
          ) : (
            <TextCover text={project.cover} large />
          )}
        </div>

        <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-pretty text-2xl font-medium leading-snug tracking-tight md:text-3xl">{project.productAbout}</p>

            {project.metrics?.length ? (
              <dl className="mt-12 grid grid-cols-2 gap-8 border-y border-line py-8 md:grid-cols-4">
                {project.metrics.map((m: { value: string; suffix?: string; label: string }) => (
                  <div key={m.label} className="flex flex-col-reverse">
                    <dt className="mt-1 text-sm text-body">{m.label}</dt>
                    <dd className="text-3xl font-semibold tracking-tight">{m.value}{m.suffix}</dd>
                  </div>
                ))}
              </dl>
            ) : null}

            <div className="mt-12 grid gap-10">
              {story.map((s) => (
                <section key={s.heading}>
                  <h2 className="text-xl font-semibold tracking-tight md:text-2xl">{s.heading}</h2>
                  <p className="mt-3 max-w-[68ch] text-lg leading-relaxed text-body">{s.text}</p>
                </section>
              ))}
              {project.solution ? (
                <section className="rounded-2xl bg-brand-soft p-6 md:p-8">
                  <h2 className="text-xl font-semibold tracking-tight md:text-2xl">The solution</h2>
                  <p className="mt-3 max-w-[68ch] text-lg leading-relaxed text-ink">{project.solution}</p>
                </section>
              ) : null}
            </div>
          </div>

          <aside className="lg:col-span-4">
            <dl className="grid gap-6 rounded-2xl border border-line bg-surface p-6 lg:sticky lg:top-24">
              {project.demo ? (
                <div>
                  <dt className="font-semibold">Type</dt>
                  <dd className="mt-1 text-body">Demo project</dd>
                </div>
              ) : null}
              <div>
                <dt className="font-semibold">Year</dt>
                <dd className="mt-1 text-body">{project.year}</dd>
              </div>
              {project.technology?.length ? (
                <div>
                  <dt className="font-semibold">Built with</dt>
                  <dd className="mt-1 leading-relaxed text-body">{project.technology.join(", ")}</dd>
                </div>
              ) : null}
            </dl>
          </aside>
        </div>

        {project.gallery?.length ? (
          <div className="mt-16 grid gap-4 md:grid-cols-2 md:gap-6">
            {project.gallery.map((src: string, i: number) => (
              <div
                key={src}
                className={`relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-mist ${i === 0 ? "md:col-span-2 md:aspect-[16/7]" : ""}`}
              >
                <Image
                  src={src}
                  alt={`${project.title}, image ${i + 1}`}
                  fill
                  sizes={i === 0 ? "(max-width: 1280px) 100vw, 1216px" : "(max-width: 768px) 100vw, 600px"}
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </main>
  );
}
