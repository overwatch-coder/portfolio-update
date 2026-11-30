import { BsGithub, BsInstagram, BsLinkedin, BsWhatsapp } from "react-icons/bs";
import { FaXTwitter } from "react-icons/fa6";
import { github, linkedin } from "@/lib/portfolio";

const socials = [
  { label: "GitHub", href: github, icon: BsGithub },
  { label: "LinkedIn", href: linkedin, icon: BsLinkedin },
  { label: "Instagram", href: "https://www.instagram.com/brainy_201/", icon: BsInstagram },
  { label: "X", href: "https://www.twitter.com/overwatch_coder", icon: FaXTwitter },
  { label: "WhatsApp", href: "https://wa.me/+212777824970", icon: BsWhatsapp },
];

export function SocialMedia() {
  return (
    <ul className="social-links" aria-label="Social profiles">
      {socials.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a className="icon-button" href={href} target="_blank" rel="noreferrer" aria-label={label}>
            <Icon aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
