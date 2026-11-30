import * as Tabs from "@radix-ui/react-tabs";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

type ProjectCategory = "fullstack" | "frontend" | "ai";

type Project = {
  title: string;
  description: string;
  skillset: string[];
  image: string;
  imageHeight: number;
  github?: string;
  demo: string;
};

const projects: Record<ProjectCategory, Project[]> = {
  frontend: [
    {
      title: "Nobies Lens",
      github: "https://github.com/overwatch-coder/nobies_lens",
      demo: "https://nobies-lens.vercel.app",
      description:
        "A photography portfolio that brings galleries and service information together for prospective clients.",
      skillset: ["React", "Vite", "TypeScript", "Tailwind CSS"],
      image: "nobies-lens",
      imageHeight: 508,
    },
    {
      title: "Qlik Studios",
      github: "https://github.com/overwatch-coder/qlikstudios-rebuild",
      demo: "https://qlikstudios.vercel.app/",
      description:
        "A photography portfolio with a booking form for client appointments and inquiries.",
      skillset: [
        "Next.js",
        "Tailwind CSS",
        "TypeScript",
        "Zod",
        "React Hook Form",
        "EmailJS",
      ],
      image: "qlikstudio",
      imageHeight: 550,
    },
    {
      title: "D Rwoy",
      github: "https://github.com/overwatch-coder/drwoy",
      demo: "https://officialdrwoy.vercel.app/",
      description:
        "An artist website for music releases, merchandise, newsletter sign-ups, and social links.",
      skillset: ["Tailwind CSS", "React", "Mailchimp"],
      image: "drwoy",
      imageHeight: 517,
    },
    {
      title: "ETL",
      demo: "https://etl-express.vercel.app/",
      skillset: ["React", "Tailwind CSS"],
      description:
        "A logistics website for vehicle transport, rides, repairs, and appointment bookings.",
      image: "etl",
      imageHeight: 522,
    },
    {
      title: "VaMiDzo",
      github: "https://github.com/overwatch-coder/src-campaign-uhas",
      demo: "https://src-campaign-uhas.vercel.app/",
      description:
        "A campaign website that explains a student council candidate’s goals and initiatives.",
      skillset: ["Next.js", "Tailwind CSS"],
      image: "src",
      imageHeight: 522,
    },
  ],
  fullstack: [
    {
      title: "StreameFlix",
      github: "https://github.com/overwatch-coder/streameflix",
      demo: "https://streameflix.vercel.app/",
      description:
        "A movie and TV discovery app with trending titles, genre filters, and search powered by TMDB.",
      skillset: ["Next.js", "Tailwind CSS", "TypeScript", "TMDB API"],
      image: "streameflix",
      imageHeight: 524,
    },
    {
      title: "Money’s Outlet",
      github: "https://github.com/overwatch-coder/moneys-outlet",
      demo: "https://moneysoutlet.vercel.app/",
      description:
        "A sneaker and apparel storefront with product catalogs, customer sign-in, and inventory management.",
      skillset: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
      image: "moneys-outlet",
      imageHeight: 508,
    },
    {
      title: "Elita Apparel",
      github: "https://github.com/overwatch-coder/elita-apparel",
      demo: "https://elita-apparel.vercel.app/",
      description:
        "An online store for African print collections with product discovery and Paystack checkout.",
      skillset: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Paystack"],
      image: "elita-apparel",
      imageHeight: 524,
    },
    {
      title: "Elita Jewelry",
      github: "https://github.com/overwatch-coder/elita-jewelry",
      demo: "https://elita-jewelry.vercel.app/",
      description:
        "A jewelry storefront for browsing handcrafted collections and placing orders.",
      skillset: [
        "React",
        "Vite",
        "TypeScript",
        "Tailwind CSS",
        "Laravel",
        "MySQL",
      ],
      image: "elita",
      imageHeight: 508,
    },
    {
      title: "PTM App",
      github: "https://github.com/overwatch-coder/propose2me",
      demo: "https://ptm-app.vercel.app/",
      description:
        "An app for creating personal proposal links with sign-in, real-time replies, and email notifications.",
      skillset: [
        "Node.js",
        "Express",
        "Next.js",
        "Tailwind CSS",
        "MongoDB",
        "TypeScript",
      ],
      image: "ptm",
      imageHeight: 522,
    },
    {
      title: "Metakay",
      github: "https://github.com/overwatch-coder/metakay",
      demo: "https://metakay.vercel.app/",
      description:
        "A fashion portfolio and storefront with a shopping cart and a CMS-backed catalog.",
      skillset: ["React", "Tailwind CSS", "Contentful CMS"],
      image: "metakay",
      imageHeight: 522,
    },
  ],
  ai: [
    {
      title: "LetterCraft",
      github: "https://github.com/overwatch-coder/lettercraft",
      demo: "https://lettercraft.vercel.app/",
      description:
        "A cover letter generator that adapts a draft to a job description and the applicant’s profile.",
      skillset: ["React", "TypeScript", "Vite", "Tailwind CSS", "OpenAI API"],
      image: "lettercraft",
      imageHeight: 515,
    },
    {
      title: "StudyBot",
      github: "https://github.com/overwatch-coder/studybot",
      demo: "https://studybot-ai.vercel.app/",
      description:
        "An AI study assistant that generates study materials and answers questions.",
      skillset: [
        "React",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "OpenAI API",
        "Supabase",
      ],
      image: "studybot",
      imageHeight: 515,
    },
  ],
};

const featured = ["elita", "streameflix", "lettercraft", "nobies-lens"];
const byImage = new Map(Object.values(projects).flat().map((item) => [item.image, item]));
const featuredProjects = featured.flatMap((image) => byImage.get(image) ?? []);
const categories = [
  { id: "featured", label: "Featured", items: featuredProjects },
  { id: "fullstack", label: "Full stack", items: projects.fullstack },
  { id: "frontend", label: "Frontend", items: projects.frontend },
  { id: "ai", label: "AI apps", items: projects.ai },
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className="project-image">
        <Image
          src={`/work/${project.image}.webp`}
          alt={`${project.title} website screenshot`}
          width={1120}
          height={project.imageHeight}
          sizes="(min-width: 1328px) 595px, (min-width: 700px) 46vw, 92vw"
        />
      </div>
      <div className="project-body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="project-tags" aria-label="Technologies">
          {project.skillset.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <div className="project-links flex flex-wrap gap-5">
          <a
            className="text-link"
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${project.title} demo`}
          >
            Demo <ArrowUpRight aria-hidden="true" />
          </a>
          {project.github && (
            <a
              className="text-link secondary-link"
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${project.title} source code`}
            >
              Source code <ArrowUpRight aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section projects-section" aria-labelledby="projects-title">
      <div className="wrap">
        <Tabs.Root defaultValue="featured" className="project-tabs">
          <div className="section-heading">
            <h2 id="projects-title">Selected work</h2>
            <Tabs.List className="tab-list" aria-label="Project categories">
              {categories.map(({ id, label }) => (
                <Tabs.Trigger className="tab" key={id} value={id}>{label}</Tabs.Trigger>
              ))}
            </Tabs.List>
          </div>
          {categories.map(({ id, items }) => (
            <Tabs.Content key={id} value={id} className="project-panel">
              <div className="project-grid">
                {items.map((project) => <ProjectCard key={project.image} project={project} />)}
              </div>
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </div>
    </section>
  );
}
