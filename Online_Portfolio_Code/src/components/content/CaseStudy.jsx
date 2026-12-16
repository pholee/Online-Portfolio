import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { getProjectBySlug, getNextProject } from "../../data/projects";
import { ProjectDevice } from "../devices/ProjectDevice";
import { CaseStudySections } from "./CaseStudySections";

export const CaseStudy = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = getProjectBySlug(slug);

  // Back returns to exactly where the visitor was on the homepage (or this
  // project's row, if they arrived here directly).
  const goBack = () => navigate("/", { state: { scrollTo: `#${slug}`, restoreScroll: true } });

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") navigate("/", { state: { scrollTo: `#${slug}`, restoreScroll: true } });
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navigate, slug]);

  if (!project) {
    return (
      <section className="py-32 flex items-center justify-center">
        <div className="text-center">
          <p className="text-text-2 mb-4">That project doesn&apos;t exist.</p>
          <Link to="/" className="text-text-1 underline underline-offset-4">
            Back home
          </Link>
        </div>
      </section>
    );
  }

  const next = getNextProject(slug);

  return (
    <article key={slug} className="pt-8">
      <button
        type="button"
        onClick={goBack}
        aria-label="Back to all work"
        className="group inline-flex items-center size-11 text-title text-text-2 hover:text-text-1 transition-colors cursor-pointer"
      >
        <span className="nudge nudge-left" aria-hidden="true">←</span>
      </button>

      {/* Title, summary and facts beside the mockup */}
      <header className="animate-rise mt-8 md:mt-12 grid-12 gap-y-12 items-center">
        <div className="col-span-12 md:col-span-10 lg:col-span-5">
          <p className="label">
            {project.projectType} · {project.isSoon ? `Coming ${project.year}` : project.year}
          </p>
          <h1 className="mt-2 text-display-s md:text-display-m tracking-[-0.03em] font-normal text-balance">
            {project.title}
          </h1>
          <p className="mt-6 text-lead text-text-2 max-w-[40ch]">{project.intro}</p>

          <dl className="mt-8 grid grid-cols-2 gap-6 max-w-[400px]">
            <div>
              <dt className="label">Tools</dt>
              <dd className="mt-2 text-small text-text-2">{project.tools.join(", ")}</dd>
            </div>
            {project.linkHref && (
              <div>
                <dt className="label">Live</dt>
                <dd className="mt-2 text-small">
                  <a
                    href={project.linkHref}
                    target="_blank"
                    rel="noreferrer"
                    className="group text-text-2 underline decoration-line underline-offset-4 hover:text-text-1 hover:decoration-text-1 transition-colors"
                  >
                    {project.linkLabel} <span className="nudge nudge-out">↗</span>
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>

        <div className="col-span-12 min-w-0 lg:col-span-7 lg:col-start-6">
          <ProjectDevice device={project.device} />
        </div>
      </header>

      {/* Story: the project's content blocks */}
      <div className="mt-24 md:mt-32">
        <CaseStudySections sections={project.sections} />
      </div>

      {/* Next project, or back home at the end of the list */}
      <nav aria-label="More work" className="mt-24 md:mt-32 border-t border-line py-8 md:py-12 flex flex-wrap items-center justify-between gap-4">
        {/* Only the title itself is clickable, not the label or the row */}
        <span className="label">{next ? "Next project" : "That’s everything"}</span>
        {next ? (
          <Link
            to={`/work/${next.slug}`}
            className="group text-title md:text-heading tracking-[-0.02em] text-text-1 hover:text-text-2 transition-colors"
          >
            {next.title} <span className="nudge nudge-right">→</span>
          </Link>
        ) : (
          <button
            type="button"
            onClick={goBack}
            className="group text-title md:text-heading tracking-[-0.02em] text-text-1 hover:text-text-2 transition-colors cursor-pointer"
          >
            Back to all work <span className="nudge nudge-right">→</span>
          </button>
        )}
      </nav>
    </article>
  );
};
