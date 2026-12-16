import { Link } from "react-router";
import { featuredProjects } from "../../data/projects";
import { ProjectDevice } from "../devices/ProjectDevice";

// Featured work: one row per project on the 12-column grid. The mockup takes
// 7 columns and the copy 4, with a column of air between; rows alternate
// sides like a spread.
export const Projects = () => (
  <section
    id="work"
    aria-label="Selected work"
    className="grid gap-24 md:gap-32 lg:gap-40 pb-24 md:pb-32 lg:pb-40"
  >
    {featuredProjects.map((project, index) => {
      const flip = index % 2 === 1;
      return (
        <article key={project.slug} id={project.slug} className="grid-12 gap-y-8 items-center">
          <div
            className={`col-span-12 min-w-0 lg:col-span-7 ${
              flip ? "lg:col-start-6 lg:row-start-1" : "lg:col-start-1"
            }`}
          >
            <ProjectDevice device={project.device} />
          </div>

          <div
            className={`col-span-12 md:col-span-8 lg:col-span-4 lg:row-start-1 ${
              flip ? "lg:col-start-1" : "lg:col-start-9"
            }`}
          >
            <p className="label">
              {project.projectType} · {project.isSoon ? `Coming ${project.year}` : project.year}
            </p>
            <h2 className="mt-2 text-title md:text-heading tracking-[-0.02em] font-normal">
              {project.title}
            </h2>
            <p className="mt-4 text-body text-text-2 max-w-[40ch]">{project.teaser}</p>
            <Link
              to={`/work/${project.slug}`}
              className="group mt-6 inline-flex items-center gap-2 h-11 px-6 rounded-full bg-text-1 text-background text-small font-medium transition-colors hover:bg-text-2"
            >
              View case study <span className="nudge nudge-right">→</span>
            </Link>
          </div>
        </article>
      );
    })}
  </section>
);
