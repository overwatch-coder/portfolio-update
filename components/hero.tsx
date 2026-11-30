import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { emailLink, github, linkedin } from "@/lib/portfolio";

export function Hero() {
  return (
    <section id="top" className="hero" data-enter aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-byline">Nyamadi Atsu <span aria-hidden="true">/</span> Overwatch Coder</p>
          <h1 id="hero-title" className="hero-title">
            Full-stack <em>developer.</em>
          </h1>
          <p className="hero-lead">
            I build online stores, AI tools, and the dashboards teams use to manage their work.
          </p>
          <div className="hero-actions flex flex-wrap gap-3">
            <a className="button button-primary" href="#projects">
              View projects <ArrowDown aria-hidden="true" />
            </a>
            <a className="button button-outline" href="#contact">
              Get in touch <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <div className="hero-links flex flex-wrap gap-x-5">
            <a className="text-link" href={github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight aria-hidden="true" />
            </a>
            <a className="text-link" href={linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight aria-hidden="true" />
            </a>
            <a className="text-link" href={emailLink}>
              Email <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="portrait-mat">
          <figure className="portrait" data-moment="picture-develops" data-moment-opts='{"look":"film"}'>
            <Image
              src="/work/nyamadi-atsu.webp"
              alt="Nyamadi Atsu looking through the viewfinder of a camera"
              width={1120}
              height={1120}
              sizes="(min-width: 1264px) 516px, (min-width: 821px) 44vw, 92vw"
              preload
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
