import { useEffect, useRef, useState } from "react";

// Renders a case study's `sections` array (see data/projects.js for the
// block types). Each block is styled once here, so pages can take any shape
// while spacing and type stay consistent.
//
// On desktop, headings sit in the left 4 columns and everything else starts
// at column 6. Media comes in three widths only (see `widths`).

// Files in public/ are served under the site's base path (/Online-Portfolio/).
const asset = (path) => `${import.meta.env.BASE_URL.replace(/\/?$/, "/")}${path}`;

const usePrefersReducedMotion = () => {
  const query = "(prefers-reduced-motion: reduce)";
  const [reduced, setReduced] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = (e) => setReduced(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);
  return reduced;
};

const Caption = ({ children }) =>
  children ? (
    <figcaption className="mt-2 text-small text-text-3">{children}</figcaption>
  ) : null;

// One image or video. Short `loop` clips (former GIFs) play silently on a
// loop like a GIF would; anything else gets player controls.
const Media = ({ item, className = "" }) => {
  const reduced = usePrefersReducedMotion();
  const style = { aspectRatio: `${item.width} / ${item.height}` };
  const classes = `block w-full h-auto rounded-lg border border-line bg-surface ${className}`;

  if (item.src.endsWith(".mp4")) {
    const autoplay = item.loop && !reduced;
    return (
      <video
        src={asset(item.src)}
        poster={item.poster ? asset(item.poster) : undefined}
        width={item.width}
        height={item.height}
        style={style}
        className={classes}
        aria-label={item.alt}
        playsInline
        muted={item.loop}
        loop={item.loop}
        autoPlay={autoplay}
        controls={!autoplay}
        preload={item.loop ? "auto" : "none"}
      />
    );
  }

  return (
    <img
      src={asset(item.src)}
      alt={item.alt}
      width={item.width}
      height={item.height}
      style={style}
      loading="lazy"
      decoding="async"
      className={classes}
    />
  );
};

const FullSizeLink = ({ href }) => (
  <a
    href={asset(href)}
    target="_blank"
    rel="noreferrer"
    className="group text-text-2 underline decoration-line underline-offset-4 hover:text-text-1 hover:decoration-text-1 transition-colors"
  >
    Open full size <span className="nudge nudge-out">↗</span>
  </a>
);

// The three media widths. "full" spans the page; "column" lines up with the
// text; "phone" is for a single portrait screen, also in the text column.
const TEXT_COLUMN = "col-span-12 lg:col-span-7 lg:col-start-6";
const widths = {
  full: "col-span-12",
  column: TEXT_COLUMN,
  phone: `${TEXT_COLUMN} w-full max-w-[360px]`,
};

// On phones, large diagrams sit in a frame that pans both ways. This opens the
// frame on the part named by `focus` ([x, y], each 0 to 1) instead of a corner.
const useDiagramFocus = ([x, y] = [0, 0.5]) => {
  const frame = useRef(null);
  useEffect(() => {
    const el = frame.current;
    if (el.scrollHeight <= el.clientHeight) return; // shown in full height
    el.scrollLeft = (el.scrollWidth - el.clientWidth) * x;
    el.scrollTop = (el.scrollHeight - el.clientHeight) * y;
  }, [x, y]);
  return frame;
};

const DiagramFrame = ({ focus, ...props }) => <div ref={useDiagramFocus(focus)} role="region" {...props} />;

// Detailed diagrams. From tablet up the whole diagram is shown; on phones it
// is drawn at a readable size (`mobileWidth`) inside a frame that pans.
const Diagram = ({ item, mobileWidth, focus }) => (
  <DiagramFrame
    focus={focus}
    tabIndex={0}
    aria-label={item.alt}
    className="overflow-auto max-h-[420px] md:max-h-none rounded-lg border border-line bg-surface"
  >
    <img
      src={asset(item.src)}
      alt={item.alt}
      width={item.width}
      height={item.height}
      loading="lazy"
      decoding="async"
      style={{ "--mobile-width": `${mobileWidth}px` }}
      className="block h-auto max-w-none w-[var(--mobile-width)] md:w-full"
    />
  </DiagramFrame>
);

const blocks = {
  heading: ({ text }) => (
    <h2 className="text-title md:text-heading tracking-[-0.02em] font-normal max-w-[24ch] text-balance col-span-12 lg:col-span-4">
      {text}
    </h2>
  ),

  // `text` is one paragraph, or a list of paragraphs.
  text: ({ text }) => (
    <div className={`${TEXT_COLUMN} grid gap-4 max-w-[640px] text-body md:text-lead text-text-2`}>
      {[].concat(text).map((paragraph, i) => (
        <p key={i}>{paragraph.trim()}</p>
      ))}
    </div>
  ),

  // size: "full" (default), "column" or "phone". fullSrc adds an "Open full
  // size" link. mobileWidth turns the image into a pannable diagram on phones.
  image: ({ size = "full", caption, fullSrc, mobileWidth, focus, ...item }) => (
    <figure className={widths[size]}>
      {mobileWidth ? <Diagram item={item} mobileWidth={mobileWidth} focus={focus} /> : <Media item={item} />}
      {(caption || fullSrc) && (
        <Caption>
          {caption}
          {mobileWidth && <span className="md:hidden"> · Drag to explore</span>}
          {fullSrc && (
            <>
              {caption && " · "}
              <FullSizeLink href={fullSrc} />
            </>
          )}
        </Caption>
      )}
    </figure>
  ),

  // A row of images at equal height, each as wide as its proportions need.
  // Rows of narrow (phone) screens scroll sideways on small screens rather
  // than shrinking to unreadable.
  gallery: ({ items, caption, size = "full" }) => {
    const portrait = items.every((item) => item.height > item.width);
    return (
      <figure className={widths[size]}>
        <div className={portrait ? "overflow-x-auto pb-2 -mx-6 px-6 md:mx-0 md:px-0 md:pb-0 md:overflow-visible" : ""}>
          <div className={`flex gap-4 md:gap-6 ${portrait ? "w-max md:w-full" : "flex-col sm:flex-row"}`}>
            {items.map((item) => (
              // Grow in proportion to aspect ratio so the row shares one
              // height — only once the row is laid out horizontally.
              <div
                key={item.src}
                className={
                  portrait
                    ? "w-[200px] shrink-0 md:w-auto md:[flex:var(--ratio)_1_0%]"
                    : "sm:[flex:var(--ratio)_1_0%]"
                }
                style={{ "--ratio": item.width / item.height }}
              >
                <Media item={item} />
                {item.label && <Caption>{item.label}</Caption>}
              </div>
            ))}
          </div>
        </div>
        <Caption>{caption}</Caption>
      </figure>
    );
  },

  // Two versions side by side, e.g. an early prototype and the final one.
  compare: ({ before, after, caption }) => (
    <figure className={widths.full}>
      <div className="grid gap-6 sm:grid-cols-2 items-start">
        {[before, after].map((item) => (
          <div key={item.src}>
            <Media item={item} />
            <Caption>{item.label}</Caption>
          </div>
        ))}
      </div>
      <Caption>{caption}</Caption>
    </figure>
  ),

  // Very wide diagrams (wireflows): shown at a readable height and scrolled
  // sideways.
  scroll: ({ caption, fullSrc, focus, ...item }) => (
    <figure className={widths.full}>
      <DiagramFrame focus={focus} className="overflow-auto max-h-[420px] md:max-h-none rounded-lg border border-line bg-surface" tabIndex={0} aria-label={`${item.alt} — scroll sideways`}>
        <img
          src={asset(item.src)}
          alt={item.alt}
          width={item.width}
          height={item.height}
          loading="lazy"
          decoding="async"
          className="block h-[840px] md:h-[720px] w-auto max-w-none"
        />
      </DiagramFrame>
      <Caption>
        {caption ? `${caption} · ` : ""}
        <span className="md:hidden">Drag to explore</span>
        <span className="hidden md:inline">Scroll sideways</span>
        {fullSrc && (
          <>
            {" · "}
            <FullSizeLink href={fullSrc} />
          </>
        )}
      </Caption>
    </figure>
  ),

  // Tall full-page designs (wireframes, long pages): shown in a fixed-height
  // frame that scrolls vertically. overscroll-contain stops the page taking
  // over when the frame reaches its end.
  page: ({ size = "column", caption, fullSrc, ...item }) => (
    <figure className={widths[size]}>
      <div
        tabIndex={0}
        aria-label={`${item.alt} — scroll to see the whole page`}
        className="max-h-[480px] md:max-h-[600px] overflow-y-auto overscroll-contain rounded-lg border border-line bg-surface"
      >
        <img
          src={asset(item.src)}
          alt={item.alt}
          width={item.width}
          height={item.height}
          loading="lazy"
          decoding="async"
          className="block w-full h-auto"
        />
      </div>
      <Caption>
        {caption ? `${caption} · ` : ""}Scroll to see the whole page
        {fullSrc && (
          <>
            {" · "}
            <FullSizeLink href={fullSrc} />
          </>
        )}
      </Caption>
    </figure>
  ),

  // "My role" / "Results" summary at the top of a case study: two short
  // labelled lists side by side.
  summary: ({ role, results }) => (
    <div className="col-span-12 grid-12 gap-y-8 border-y border-line py-8">
      {[
        ["My role", role],
        ["Results", results],
      ]
        .filter(([, items]) => items?.length)
        .map(([label, items]) => (
          <div key={label} className="col-span-12 md:col-span-6 lg:col-span-5 lg:even:col-start-7">
            <div className="label mb-4">{label}</div>
            <ul className="grid gap-2 text-body text-text-1">
              {items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
    </div>
  ),

  list: ({ items }) => (
    <ul className={`${TEXT_COLUMN} grid gap-2 max-w-[640px] text-body md:text-lead text-text-2 list-disc pl-6 marker:text-text-3`}>
      {items.map((item, i) => (
        <li key={i} className="pl-2">
          {item}
        </li>
      ))}
    </ul>
  ),

  quote: ({ text, attribution }) => (
    <blockquote className={`${TEXT_COLUMN} max-w-[640px] border-l-2 border-text-1 pl-6`}>
      <p className="text-title md:text-heading tracking-[-0.02em] text-balance">
        “{text}”
      </p>
      {attribution && (
        <footer className="mt-4 text-small text-text-3">{attribution}</footer>
      )}
    </blockquote>
  ),

  // What people needed, and the page each need became.
  needs: ({ items }) => (
    <ul className="col-span-12 grid gap-8 md:grid-cols-3 md:gap-6">
      {items.map((item) => (
        <li key={item.page} className="border-t border-line pt-6 flex flex-col gap-6">
          <div>
            <p className="label">Need</p>
            <p className="mt-2 text-title tracking-[-0.02em]">{item.need}</p>
            <p className="mt-2 text-body text-text-2">{item.text}</p>
          </div>
          <div className="md:mt-auto">
            <p className="label">Became</p>
            <p className="mt-2 text-title tracking-[-0.02em]">{item.page}</p>
          </div>
        </li>
      ))}
    </ul>
  ),

  // Three linked panels: what goes in, the product, and who it helps. Stacked
  // until there is room for a row. Each item is { title, text? }.
  flow: ({ from, product, to }) => {
    const panel = "flex-1 min-w-0 rounded-lg p-6";
    const arrow = (
      <span aria-hidden="true" className="self-center text-title rotate-90 lg:rotate-0">→</span>
    );
    const list = ({ label, items }) => (
      <div className={`${panel} bg-surface`}>
        <p className="label mb-4">{label}</p>
        <ul>
          {items.map((item) => (
            <li key={item.title} className="border-t border-line py-3 last:pb-0">
              {item.title}
              {item.text && <span className="block text-small text-text-3">{item.text}</span>}
            </li>
          ))}
        </ul>
      </div>
    );
    return (
      <div className="col-span-12 flex flex-col lg:flex-row gap-2 lg:gap-4">
        {list(from)}
        {arrow}
        <div className={`${panel} bg-text-1 text-background`}>
          <p className="text-title tracking-[-0.02em]">{product.title}</p>
          <p className="mt-2 text-small opacity-80">{product.text}</p>
        </div>
        {arrow}
        {list(to)}
      </div>
    );
  },
};

// Split the flat list into chapters, each starting at a heading, so a heading
// shares a row with the text that follows it.
const toChapters = (sections) =>
  sections.reduce((chapters, section) => {
    if (section.type === "heading" || chapters.length === 0) chapters.push([]);
    chapters[chapters.length - 1].push(section);
    return chapters;
  }, []);

export const CaseStudySections = ({ sections }) => (
  <div className="grid grid-cols-[minmax(0,1fr)] gap-20 md:gap-32">
    {toChapters(sections).map((chapter, i) => (
      <section key={i} className="grid-12 gap-y-6 md:gap-y-10">
        {chapter.map((section, j) => {
          const Block = blocks[section.type];
          return Block ? <Block key={j} {...section} /> : null;
        })}
      </section>
    ))}
  </div>
);
