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
            I’m Nyamadi Mawumenyo Atsu, a full-stack developer with a master’s
            degree in embedded electronics.
          </p>
          <p>
            I’ve built and deployed web applications for shopping, studying,
            and managing day-to-day work. I work across the interface, APIs,
            and data those applications depend on.
          </p>
          <p>
            My studies covered programming and machine learning, with hands-on
            work in MATLAB, Proteus, AutoCAD, LabVIEW, Python, R, and Arduino.
          </p>
          <a className="button button-outline mt-2" href={resume} download>
            Download résumé <Download aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
