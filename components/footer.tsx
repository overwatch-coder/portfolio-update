import { emailLink, github, linkedin } from "@/lib/portfolio";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <p>© {new Date().getFullYear()} Nyamadi Atsu</p>
        <div className="flex flex-wrap gap-x-5">
          <a className="text-link" href={github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="text-link" href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="text-link" href={emailLink}>Email</a>
        </div>
      </div>
    </footer>
  );
}
