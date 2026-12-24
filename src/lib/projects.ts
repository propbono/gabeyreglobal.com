export interface Project {
  title: string;
  /** ISO date (YYYY-MM-DD). Newest projects are listed first. */
  date: string;
  category: string;
  description: string;
  href: string;
  image?: string;
}

export const PROJECTS: Project[] = [
  {
    title: "Gemprint",
    date: "2026-12-24",
    category: "E-commerce & Print Platform",
    description:
      "Full-stack e-commerce print shop with order management. Live product catalogue with instant pricing and configurable products, artwork upload, cart & checkout, Stripe and Interac e-Transfer payments, customer accounts with order history and invoices, Wave invoicing, and an operator order-management dashboard built on Payload CMS.",
    href: "https://gemprint.ca",
    image: "/images/gemprint-screenshot.png",
  },
  {
    title: "Archdrill",
    date: "2026-11-23",
    category: "SaaS / AI Application",
    description:
      "AI-powered system-design interview coach. Paste a job description to get a tailored architecture challenge with adaptive follow-up evaluation and a strengths/improvements summary.",
    href: "https://archdrill.com",
    image: "/images/archdrill-screenshot.png",
  },
  {
    title: "Greg Mozer",
    date: "2025-06-15",
    category: "Personal Brand & Portfolio",
    description:
      "Personal portfolio and brand site. Demonstrates range across web development, game dev, and creative coding.",
    href: "https://gmozer.ca",
    image: "/images/gmozer-screenshot.png",
  },
  {
    title: "Cloudfide",
    date: "2025-03-10",
    category: "Web Application",
    description:
      "Cloud-based file tree explorer. Built with React and modern web technologies.",
    href: "https://cloudfide.vercel.app",
    image: "/images/cloudfide-screenshot.png",
  },
  {
    title: "Wizcode Music",
    date: "2024-11-05",
    category: "Web Application",
    description:
      "Music discovery app using iTunes API and React Query. Demonstrates API integration, state management, and testing with Vitest.",
    href: "https://wizcode-music.vercel.app",
    image: "/images/wizcode-screenshot.png",
  },
];

/**
 * Sort projects newest-first by their ISO date, with a deterministic
 * alphabetical title tie-break. Editing a project's `date` changes its
 * position on every listing surface.
 */
export function sortProjects(projects: readonly Project[]): Project[] {
  return [...projects].sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? 1 : -1;
    return a.title.localeCompare(b.title);
  });
}

/** Shared, date-sorted project list used by every project listing surface. */
export const PROJECTS_SORTED: Project[] = sortProjects(PROJECTS);
