import { useEffect, useState } from "react";

// Renders a case study's `sections` array (see data/projects.js for the
// block types). Each block is styled once here, so pages can take any shape
// while spacing and type stay consistent.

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

const widths = {
  small: "max-w-[280px]",
  phone: "max-w-[360px]",
  narrow: "max-w-[720px]",
  wide: "max-w-full",
};

const blocks = {
  heading: ({ text }) => (
    <h2 className="text-title md:text-heading tracking-[-0.02em] font-normal max-w-[24ch] text-balance mt-8 md:mt-12 -mb-2 first:mt-0">
      {text}
    </h2>
  ),

  // `text` is one paragraph, or a list of paragraphs.
  text: ({ text }) => (
    <div className="grid gap-4 max-w-[640px] text-body md:text-lead text-text-2">
      {[].concat(text).map((paragraph, i) => (
        <p key={i}>{paragraph.trim()}</p>
      ))}
    </div>
  ),

  // size: "wide" (default), "narrow", "phone" for portrait screens/video, or "small". fullSrc adds an "Open full size" link
  // for detailed diagrams.
  image: ({ size = "wide", caption, fullSrc, ...item }) => (
    <figure className={`w-full ${widths[size]}`}>
      <Media item={item} />
      {(caption || fullSrc) && (
        <Caption>
          {caption}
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
  gallery: ({ items, caption }) => {
    const portrait = items.every((item) => item.height > item.width);
    return (
      <figure className="w-full">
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
    // Portrait pairs (phone screens) are kept narrower so they don't tower
    <figure className={`w-full ${before.height > before.width ? "max-w-[600px]" : "max-w-[880px]"}`}>
      <div className="grid grid-cols-2 gap-4 md:gap-6 items-start">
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
  scroll: ({ caption, fullSrc, ...item }) => (
    <figure className="w-full">
      <div className="overflow-x-auto rounded-lg border border-line bg-surface" tabIndex={0} aria-label={`${item.alt} — scroll sideways`}>
        <img
          src={asset(item.src)}
          alt={item.alt}
          width={item.width}
          height={item.height}
          loading="lazy"
          decoding="async"
          className="block h-80 md:h-[480px] lg:h-[560px] w-auto max-w-none"
        />
      </div>
      <Caption>
        {caption ? `${caption} · ` : ""}Scroll sideways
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
  page: ({ size = "narrow", caption, fullSrc, ...item }) => (
    <figure className={`w-full ${widths[size]}`}>
      <div
        tabIndex={0}
        aria-label={`${item.alt} — scroll to see the whole page`}
        className={`${size === "small" ? "max-h-[480px]" : "max-h-[560px] md:max-h-[720px]"} overflow-y-auto overscroll-contain rounded-lg border border-line bg-surface`}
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
    <div className="w-full grid-12 gap-y-8 border-y border-line py-8">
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
    <ul className="grid gap-2 max-w-[640px] text-body md:text-lead text-text-2 list-disc pl-6 marker:text-text-3">
      {items.map((item, i) => (
        <li key={i} className="pl-2">
          {item}
        </li>
      ))}
    </ul>
  ),

  quote: ({ text, attribution }) => (
    <blockquote className="max-w-[640px] my-4 md:my-8 border-l-2 border-text-1 pl-6">
      <p className="text-title md:text-heading tracking-[-0.02em] text-balance">
        “{text}”
      </p>
      {attribution && (
        <footer className="mt-4 text-small text-text-3">{attribution}</footer>
      )}
    </blockquote>
  ),
};

export const CaseStudySections = ({ sections }) => (
  // minmax(0, 1fr) stops wide content (the scroll block) stretching the column
  <div className="grid grid-cols-[minmax(0,1fr)] gap-8 md:gap-10 justify-items-start">
    {sections.map((section, i) => {
      const Block = blocks[section.type];
      return Block ? <Block key={i} {...section} /> : null;
    })}
  </div>
);
