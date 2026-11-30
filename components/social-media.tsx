import { ArrowUpRight } from "lucide-react";
import { github, linkedin } from "@/lib/portfolio";

const socials = [
  { label: "GitHub", href: github },
  { label: "LinkedIn", href: linkedin },
  { label: "Instagram", href: "https://www.instagram.com/brainy_201/" },
  { label: "X", href: "https://www.twitter.com/overwatch_coder" },
];

export function SocialMedia() {
  return (
    <ul className="social-links" aria-label="Social profiles">
      {socials.map(({ label, href }) => (
        <li key={label}>
          <a className="text-link" href={href} target="_blank" rel="noreferrer">
            {label} <ArrowUpRight aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
