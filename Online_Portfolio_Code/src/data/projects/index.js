import { interiorDesigner } from "./interior-designer";
import { starCity } from "./star-city";
import { koffeekickstartNet } from "./koffeekickstart-net";
import { hoomanzGame } from "./hoomanz-game";

/*
  Each project has its own file in this folder. The order of `projects` below is
  the order on the homepage.

  `year` shows alongside the project type; projects with `isSoon` read
  "Coming <year>".
  `device` picks the laptop/phone mockup shown on the homepage and case study
  (see components/devices/ProjectDevice.jsx). Archive projects also set
  `thumb`, their square image in the archive grid: a path relative to public/
  (e.g. "work/<slug>/thumb.webp"), or the name of a placeholder artwork.

  `sections` is the case study body, rendered top to bottom by
  components/content/CaseStudySections.jsx. Add, remove or reorder blocks
  freely. Media paths are relative to public/ (put files in public/work/<slug>/).

    { type: "heading", text }
    { type: "text", text }                 one paragraph, or [paragraph, …]
    { type: "list", items: [text, …] }     bullet points
    { type: "image", src, alt, width, height, caption?, size?, fullSrc?, mobileWidth?, focus? }
                                           fullSrc adds an "Open full size" link;
                                           mobileWidth (px) makes a detailed diagram
                                           pannable on phones, opening at focus [x, y]
    { type: "gallery", items: [{ src, alt, width, height, label? }], caption?, size? }
                                           one row at equal height
    { type: "compare", before: { …, label }, after: { …, label }, caption? }
                                           two landscape images side by side
    { type: "scroll", src, alt, width, height, caption?, fullSrc?, focus? }
                                           very wide diagrams, scrolled sideways
    { type: "page", src, alt, width, height, caption?, fullSrc?, size? }
                                           very tall pages, scrolled within a frame
    { type: "needs", items: [{ need, text, page }] }
                                           user needs and the page each became
    { type: "flow", from: { label, items }, product: { title, text }, to: { label, items } }
                                           systems diagram; items are { title, text? }
    { type: "summary", role: [text, …], results: [text, …] }
                                           "My role" and "Results", side by side

  `size` is one of three widths: "full" (the page), "column" (lines up with the
  text) or "phone" (one portrait screen).

  `width` / `height` are the file's pixel size (they keep the layout steady
  while it loads). .mp4 files play as video — add `loop: true` for short
  silent clips that should play like a GIF, or `poster` for a still frame.
*/
export const projects = [interiorDesigner, starCity, koffeekickstartNet, hoomanzGame];

export const featuredProjects = projects.filter((project) => !project.archive);
export const archiveProjects = projects.filter((project) => project.archive);

export const getProjectBySlug = (slug) =>
  projects.find((project) => project.slug === slug);

// "Next" stays within the same group — featured steps through featured,
// archive through archive. Returns null at the end of a group, where the
// case study offers a link back home instead of wrapping around.
export const getNextProject = (slug) => {
  const project = getProjectBySlug(slug);
  const group = project?.archive ? archiveProjects : featuredProjects;
  const index = group.findIndex((p) => p.slug === slug);
  return group[index + 1] ?? null;
};
