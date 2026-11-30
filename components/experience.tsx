const roles = [
  {
    title: "Full Stack Developer",
    organization: "Blaze & Co",
    location: "Morocco",
    period: "Jun 2026 – Present",
    points: [
      "Build and maintain full-stack web applications with Next.js.",
      "Work across user interfaces, backend services, and application integrations.",
    ],
  },
  {
    title: "Full Stack Developer",
    organization: "White Hat Digital",
    location: "Casablanca, Morocco",
    period: "May 2024 – Apr 2026",
    points: [
      "Built admin interfaces and configurable dashboards for restaurants.",
      "Developed and secured API endpoints and helped deploy web applications.",
    ],
  },
  {
    title: "React Software Developer Intern",
    organization: "Software LAB",
    location: "India",
    period: "Jun 2023 – Oct 2023",
    points: [
      "Translated Figma designs into responsive React and Next.js pages.",
      "Integrated frontend workflows with APIs and built authentication and backend endpoints in Laravel and Node.js.",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="wrap section-split">
        <div>
          <h2 id="experience-title">Experience</h2>
        </div>
        <ol className="experience-list">
          {roles.map(({ title, organization, location, period, points }) => (
            <li className="experience-entry" key={organization}>
              <p className="experience-period">{period}</p>
              <div>
                <h3>{title}</h3>
                <p className="experience-company">{organization} <span aria-hidden="true">·</span> {location}</p>
                <ul>
                  {points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
