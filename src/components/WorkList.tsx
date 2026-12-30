import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import TextCover from "@/components/TextCover";

interface Project {
  id: string;
  title: string;
  category: string;
  image?: string;
  /** Which part of the screenshot stays visible. Defaults to the top centre. */
  focus?: string;
  /** Shown instead of an image for private systems. */
  cover?: string;
  href: string;
  /** A concept built to show capability, not a client project. Listed separately and labelled. */
  demo?: boolean;
}

// External links open the live product; /work links open a case study.
const userProjects: Project[] = [
  {
    id: "cartonxpert",
    title: "CartonXpert",
    category: "Factory Website & ERP",
    image: "/images/work/cartonxpert.jpg",
    href: "/work/cartonxpert",
  },
  {
    id: "tapedges",
    title: "TapEdges",
    category: "NFC Smart Card Store & Portal",
    image: "/images/work/tapedges.jpg",
    focus: "object-left-top",
    href: "https://tapedges.com",
  },
  {
    id: "makkah-food-factory",
    title: "Makkah Food Factory",
    category: "Sales & Accounts System",
    cover: "Quotations, invoices, ledgers and petty cash in one place.",
    href: "/work/makkah-food-factory",
  },
  {
    id: "abdul-razzak-catering",
    title: "Abdul Razzak Catering",
    category: "Catering Website & Staff Portal",
    image: "/images/work/abdul-razzak-catering.jpg",
    focus: "object-left-top",
    href: "https://abdulrazzakcatering.com",
  },
  {
    id: "faaslay",
    title: "Faaslay",
    category: "Clothing Store & Inventory",
    image: "/images/work/faaslay.jpg",
    href: "https://faaslay.com",
  },
  {
    id: "sarah-palace",
    title: "Sarah Palace",
    category: "Banquet Hall Management System",
    image: "/images/work/sarah-palace.jpg",
    href: "/work/sarah-palace",
  },
  {
    id: "arouse-enterprises",
    title: "Arouse Enterprises",
    category: "Construction & Interiors Website",
    image: "/images/work/arouse-enterprises.jpg",
    href: "https://arouseenterprises.com",
  },
  {
    id: "skyline-ballroom",
    title: "Skylight Ballroom",
    category: "Ballroom & Catering Management",
    image: "/images/work/skylight-ballroom.jpg",
    href: "/work/skyline-ballroom",
  },
  {
    id: "elite-super-mart",
    title: "Elite Super Mart",
    category: "Grocery Store, WhatsApp Orders",
    image: "/images/work/elite-super-mart.jpg",
    href: "https://elite-super-mart.vercel.app",
  },
  {
    id: "alamantrust",
    title: "Al-Aman Trust",
    category: "Nonprofit / Trust Website",
    image: "/images/work/alamantrust.png",
    href: "https://alamantrustlltd.vercel.app",
  },
  {
    id: "digitalbank",
    title: "Bliq",
    category: "Fintech App",
    image: "/images/bliq.png",
    href: "/work/digitalbank",
  },
  {
    id: "welab",
    title: "Welab Health",
    category: "Healthcare Logistics Platform",
    image: "/images/welab.png",
    href: "/work/welab",
  },
  {
    id: "shariahcompliance",
    title: "Shariah Compliance Solutions",
    category: "Finance & Consulting Website",
    image: "/images/work/shariahcompliance.png",
    href: "https://shariahcompliancessolutions.vercel.app",
  },
  {
    id: "papersdock",
    title: "Papersdock",
    category: "LMS Platform",
    image: "/images/papersdock.jpg",
    href: "/work/papersdock",
  },
  {
    id: "xpertva",
    title: "Xpertva",
    category: "Corporate Website",
    image: "/images/xpertva.jpg",
    href: "/work/xpertva",
  },
  {
    id: "moosaministry",
    title: "Moosa Ministry",
    category: "Food & Restaurant Brand",
    image: "/images/work/moosaministry.jpg",
    href: "https://moosaministry.vercel.app",
  },
  {
    id: "murtaza-kazmi",
    title: "Dr Murtaza Kazmi",
    category: "Doctor Website",
    image: "/images/work/murtaza-kazmi.jpg",
    focus: "object-left-top",
    href: "https://murtuzakazmi.vercel.app",
  },
  {
    id: "royaldental",
    title: "Royal Dental & Aesthetic Clinic",
    category: "Healthcare / Clinic Website",
    image: "/images/work/royaldental.png",
    href: "https://royaldentalandaestheticclinic.vercel.app",
  },
  {
    id: "dentalandcosmetics",
    title: "Dental & Cosmetics Clinic",
    category: "Healthcare / Clinic Website",
    image: "/images/work/dentalandcosmetics.png",
    href: "https://dentalandcosmetics.vercel.app",
  },
  {
    id: "textile-erp",
    demo: true,
    title: "AJ Textiles",
    category: "Textile Industry ERP",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1600&auto=format&fit=crop",
    href: "/work/textile-erp",
  },
  {
    id: "pos-system",
    demo: true,
    title: "Smart Mini Mart",
    category: "Point of Sale System",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1600&auto=format&fit=crop",
    href: "/work/pos-system",
  },
  {
    id: "clinic-management-system",
    demo: true,
    title: "MediClinic",
    category: "Clinic Management System",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1600&auto=format&fit=crop",
    href: "/work/clinic-management-system",
  },
  {
    id: "restaurant-management-system",
    demo: true,
    title: "ServeOS",
    category: "Restaurant Management System",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop",
    href: "/work/restaurant-management-system",
  },
];

// Phone mockups are transparent cut-outs, so they sit whole on a tint instead of
// being cropped to fill like the website screenshots.
const isMockup = (src: string) => src === "/images/bliq.png" || src === "/images/welab.png";

function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, i) => {
        const isExternal = project.href.startsWith("http");
        return (
          <li key={project.id}>
            <Link
              href={project.href}
              {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group block rounded-2xl"
            >
              <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-brand-soft">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`${project.title}, ${project.category}${project.demo ? ", demo project" : ""}`}
                    fill
                    priority={!project.demo && i < 3}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                    className={`${isMockup(project.image) ? "object-contain p-6" : `object-cover ${project.focus ?? "object-top"}`} transition-transform duration-500 ease-out group-hover:scale-[1.025]`}
                  />
                ) : (
                  <TextCover text={project.cover ?? project.category} />
                )}
              </span>
              <span className="mt-4 flex items-start justify-between gap-4">
                <span>
                  <span className="flex flex-wrap items-center gap-2 text-lg font-semibold leading-snug tracking-tight">
                    {project.title}
                    {project.demo && (
                      <span className="rounded-full border border-line px-2 py-0.5 text-xs font-medium text-body">Demo</span>
                    )}
                  </span>
                  <span className="mt-0.5 block text-body">{project.category}</span>
                </span>
                <span className="flex shrink-0 items-center gap-1 font-semibold text-brand group-hover:underline group-hover:underline-offset-4">
                  {isExternal ? "Visit site" : project.demo ? "See the demo" : "Case study"}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function WorkList() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-20 pt-10 md:px-8 md:pb-28 md:pt-16">
      <h1 className="max-w-3xl text-balance text-4xl font-semibold tracking-tight md:text-6xl">
        Websites, apps and software I&apos;ve built
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-body">
        Choose &quot;Visit site&quot; to open a live client website, or &quot;Case study&quot; to see how a system works.
      </p>

      <ProjectGrid projects={userProjects.filter((p) => !p.demo)} />

      <h2 className="mt-24 text-3xl font-semibold tracking-tight md:text-4xl">Demo projects</h2>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-body">
        Concepts I designed to show how these systems work. They are not client projects.
      </p>
      <ProjectGrid projects={userProjects.filter((p) => p.demo)} />
    </div>
  );
}
