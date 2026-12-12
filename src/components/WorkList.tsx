import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  href: string;
}

const userProjects: Project[] = [
  // Real, live 2026 client sites — links go straight to the deployed product.
  {
    id: "dentalandcosmetics",
    title: "Dental & Cosmetics Clinic",
    category: "Healthcare / Clinic Website",
    image: "/images/work/dentalandcosmetics.png",
    href: "https://dentalandcosmetics.vercel.app",
  },
  {
    id: "royaldental",
    title: "Royal Dental & Aesthetic Clinic",
    category: "Healthcare / Clinic Website",
    image: "/images/work/royaldental.png",
    href: "https://royaldentalandaestheticclinic.vercel.app",
  },
  {
    id: "moosaministry",
    title: "Moosa Ministry",
    category: "Food & Restaurant Brand",
    image: "/images/work/moosaministry.png",
    href: "https://moosaministry.vercel.app",
  },
  {
    id: "alamantrust",
    title: "Al-Aman Trust",
    category: "Nonprofit / Trust Website",
    image: "/images/work/alamantrust.png",
    href: "https://alamantrustlltd.vercel.app",
  },
  {
    id: "shariahcompliance",
    title: "Shariah Compliance Solutions",
    category: "Finance & Consulting Website",
    image: "/images/work/shariahcompliance.png",
    href: "https://shariahcompliancessolutions.vercel.app",
  },
  {
    id: "sarah-palace",
    title: "Sarah Palace",
    category: "Banquet Hall Management System",
    image: "/images/work/sarah-palace.jpg",
    href: "/work/sarah-palace",
  },
  {
    id: "skyline-ballroom",
    title: "Skyline Ballroom",
    category: "Ballroom & Catering Management",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1600&auto=format&fit=crop",
    href: "/work/skyline-ballroom",
  },
  {
    id: "pos-system",
    title: "Smart Mini Mart",
    category: "Point of Sale System",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1600&auto=format&fit=crop",
    href: "/work/pos-system",
  },
  {
    id: "textile-erp",
    title: "AJ Textiles",
    category: "Textile Industry ERP",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1600&auto=format&fit=crop",
    href: "/work/textile-erp",
  },
  {
    id: "clinic-management-system",
    title: "MediClinic",
    category: "Clinic Management System",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1600&auto=format&fit=crop",
    href: "/work/clinic-management-system",
  },
  {
    id: "restaurant-management-system",
    title: "ServeOS",
    category: "Restaurant Management System",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop",
    href: "/work/restaurant-management-system",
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
    category: "Healthcare App",
    image: "/images/welab.png",
    href: "/work/welab",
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
];

// Phone mockups are transparent cut-outs, so they sit whole on a tint instead of
// being cropped to fill like the website screenshots.
const isMockup = (src: string) => src === "/images/bliq.png" || src === "/images/welab.png";

export default function WorkList() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-20 pt-10 md:px-8 md:pb-28 md:pt-16">
      <h1 className="max-w-3xl text-balance text-4xl font-semibold tracking-tight md:text-6xl">
        Websites, apps and software we&apos;ve built
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-body">
        A selection of recent projects. The first five open the live website.
      </p>

      <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {userProjects.map((project, i) => {
          const isExternal = project.href.startsWith("http");
          return (
            <li key={project.id}>
              <Link
                href={project.href}
                {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group block rounded-2xl"
              >
                <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-brand-soft">
                  <Image
                    src={project.image}
                    alt={`${project.title}, ${project.category}`}
                    fill
                    priority={i < 3}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                    className={`${isMockup(project.image) ? "object-contain p-6" : "object-cover object-top"} transition-transform duration-500 ease-out group-hover:scale-[1.025]`}
                  />
                </span>
                <span className="mt-4 flex items-start justify-between gap-4">
                  <span>
                    <span className="block text-lg font-semibold leading-snug tracking-tight">{project.title}</span>
                    <span className="mt-0.5 block text-body">{project.category}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1 font-semibold text-brand group-hover:underline group-hover:underline-offset-4">
                    {isExternal ? "Visit site" : "Case study"}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
