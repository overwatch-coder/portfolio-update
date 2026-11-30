import { Download } from "lucide-react";
import { resume } from "@/lib/portfolio";

export function About() {
  return (
    <section id="about" className="section about-section" aria-labelledby="about-title">
      <div className="wrap section-split">
        <div>
          <h2 id="about-title">About me</h2>
        </div>
        <div className="about-copy">
          <p className="about-lead">
            I am Nyamadi Atsu, a full-stack developer.
          </p>
          <p>
            I build web applications with Next.js, React, and TypeScript. My work
            spans user interfaces, backend APIs, and databases.
          </p>
          <a className="button button-outline mt-2" href={resume} download>
            Download résumé <Download aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
