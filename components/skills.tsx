import * as Tabs from "@radix-ui/react-tabs";
import { VscVscode } from "react-icons/vsc";
import {
  SiCss, SiExpress, SiFigma, SiGit, SiGithub, SiHtml5, SiJavascript,
  SiLaravel, SiMongodb, SiNestjs, SiNextdotjs, SiNodedotjs, SiPhp,
  SiPostman, SiReact, SiRedux, SiTailwindcss, SiTypescript, SiVercel,
} from "react-icons/si";

const skills = [
  {
    id: "frontend",
    label: "Frontend",
    items: [
      { name: "React", icon: SiReact, url: "https://reactjs.org/", color: "#0780a0" },
      { name: "Next.js", icon: SiNextdotjs, url: "https://nextjs.org/" },
      { name: "TypeScript", icon: SiTypescript, url: "https://www.typescriptlang.org/", color: "#3178c6" },
      { name: "Tailwind CSS", icon: SiTailwindcss, url: "https://tailwindcss.com/", color: "#027c96" },
      { name: "Redux", icon: SiRedux, url: "https://redux.js.org/", color: "#764abc" },
      { name: "HTML", icon: SiHtml5, url: "https://developer.mozilla.org/en-US/docs/Web/HTML", color: "#e34f26" },
      { name: "CSS", icon: SiCss, url: "https://developer.mozilla.org/en-US/docs/Web/CSS", color: "#663399" },
      { name: "JavaScript", icon: SiJavascript, url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", color: "#d3a600" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    items: [
      { name: "Node.js", icon: SiNodedotjs, url: "https://nodejs.org/", color: "#43853d" },
      { name: "Express", icon: SiExpress, url: "https://expressjs.com/" },
      { name: "MongoDB", icon: SiMongodb, url: "https://www.mongodb.com/", color: "#14814a" },
      { name: "Laravel", icon: SiLaravel, url: "https://laravel.com/", color: "#ff2d20" },
      { name: "PHP", icon: SiPhp, url: "https://www.php.net/", color: "#777bb3" },
      { name: "NestJS", icon: SiNestjs, url: "https://nestjs.com/", color: "#e0234e" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    items: [
      { name: "Git", icon: SiGit, url: "https://git-scm.com/", color: "#f05032" },
      { name: "GitHub", icon: SiGithub, url: "https://github.com/" },
      { name: "VS Code", icon: VscVscode, url: "https://code.visualstudio.com/", color: "#007acc" },
      { name: "Vercel", icon: SiVercel, url: "https://vercel.com/" },
      { name: "Figma", icon: SiFigma, url: "https://www.figma.com/", color: "#f24e1e" },
      { name: "Postman", icon: SiPostman, url: "https://www.postman.com/", color: "#e45425" },
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="wrap section-split">
        <div>
          <h2 id="skills-title">Tools & skills</h2>
        </div>
        <Tabs.Root defaultValue="frontend">
          <Tabs.List className="tab-list" aria-label="Skill categories">
            {skills.map(({ label, id }) => (
              <Tabs.Trigger key={id} value={id} className="tab">{label}</Tabs.Trigger>
            ))}
          </Tabs.List>
          {skills.map(({ id, items }) => (
            <Tabs.Content key={id} value={id}>
              <ul className="skill-grid">
                {items.map(({ name, icon: Icon, url, color }) => (
                  <li key={name}>
                    <a className="skill-link" href={url} target="_blank" rel="noreferrer">
                      <Icon size={18} color={color} aria-hidden="true" />
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </div>
    </section>
  );
}
