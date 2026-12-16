import { Link } from "react-router";
import { archiveProjects } from "../../data/projects";
import { ProjectThumb } from "../devices/ProjectDevice";

// Smaller pieces, as a grid of square thumbnails. Hidden when empty.
export const Archive = () => {
  if (archiveProjects.length === 0) return null;

  return (
    <section
      id="archive"
      aria-labelledby="archive-title"
      className="border-t border-line pt-12 pb-24 md:pt-16 md:pb-32"
    >
      <div className="flex justify-between items-baseline gap-4 mb-8">
        <h2 id="archive-title" className="label">Archive</h2>
        <span className="text-small text-text-3">Sketches, side projects and process</span>
      </div>

      <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {archiveProjects.map((project) => (
          <li key={project.slug} id={project.slug} className="thumb">
            <Link to={`/work/${project.slug}`} aria-label={project.title} className="block">
              <div className="thumb-img">
                <ProjectThumb thumb={project.thumb} />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};
