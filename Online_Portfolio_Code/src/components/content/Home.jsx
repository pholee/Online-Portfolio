import { archiveProjects } from "../../data/projects";

const sections = [
  { id: "work", label: "Featured" },
  ...(archiveProjects.length ? [{ id: "archive", label: "Archive" }] : []),
  { id: "about", label: "About" },
];

// CSS scroll-behavior gives the glide and honours reduced motion.
const scrollTo = (id) => document.getElementById(id)?.scrollIntoView();

export const Home = () => {
  return (
    <section className="pb-24 md:pb-32 lg:pb-40">
      {/* Header */}
      <header className="animate-rise flex justify-end items-start pt-8 md:pt-10 lg:pt-14">
        <nav aria-label="Primary" className="grid justify-items-end text-small text-text-3">
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => scrollTo(section.id)}
              className="text-right cursor-pointer hover:text-text-1 transition-colors"
            >
              {section.label}
            </button>
          ))}
        </nav>
      </header>

      {/* Statement */}
      <h1 className="animate-rise [animation-delay:.12s] mt-12 md:mt-20 lg:mt-28 text-display-s md:text-display-m lg:text-display-l tracking-[-0.03em] font-normal max-w-[640px] lg:max-w-[800px] text-balance">
        Phoebe Lee designs user experiences and builds the apps behind them.{" "}
        <span className="block text-text-3">UX designer studying Computer Science in London.</span>
      </h1>
    </section>
  );
};
