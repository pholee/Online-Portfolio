import { asset } from "../../utils/asset";

const workExperience = [
  {
    title: "Junior UX Designer, Koffeecup",
    description:
      "Wireframes and user flows for websites, experiential projects, mobile and VR games.",
    period: "Sep 2025 – Sep 2026",
  },
  {
    title: "UX Design Intern, Koffeecup",
    description:
      "Built a shared component library in Figma and designed the Gamescom 2025 competition web app.",
    period: "Jun 2025 – Aug 2025",
  },
];

const education = [
  {
    title: "BSc Computer Science (Hons)",
    description: "City St George's, University of London",
    period: "2024 – 2028",
  },
];

const elsewhere = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/pholee" },
  { label: "Email", href: "mailto:pholee18@gmail.com" },
  { label: "Resume", href: asset("Phoebe_Lee_Resume.pdf") },
];

const Column = ({ heading, listClassName = "gap-6", children }) => (
  <div className="col-span-12 md:col-span-4">
    <h3 className="label mb-6">{heading}</h3>
    <ul className={`grid ${listClassName}`}>{children}</ul>
  </div>
);

const Entry = ({ title, description, period }) => (
  <li>
    <b className="block text-body font-medium text-text-1">{title}</b>
    <span className="block mt-1 text-small text-text-2">{description}</span>
    <span className="block mt-1 text-small text-text-3 tabular-nums">{period}</span>
  </li>
);

// Experience, education and links: three equal columns of the 12-column grid.
export const About = () => (
  <section id="about" aria-label="About" className="border-t border-line pt-12 pb-24 md:pt-16 md:pb-32">
    <div className="grid-12 gap-y-12">
      <Column heading="Experience">
        {workExperience.map((job) => (
          <Entry key={job.title} {...job} />
        ))}
      </Column>

      <Column heading="Education">
        {education.map((item) => (
          <Entry key={item.title} {...item} />
        ))}
      </Column>

      <Column heading="Elsewhere" listClassName="-mt-3">
        {elsewhere.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="group inline-flex items-center gap-1 h-11 text-body text-text-2 hover:text-text-1 transition-colors"
            >
              {link.label} <span className="nudge nudge-out">↗</span>
            </a>
          </li>
        ))}
      </Column>
    </div>
  </section>
);
