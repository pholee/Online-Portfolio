// Archive projects that are not on the site yet. Nothing imports this file, so
// none of it ships. To publish one, move it to a file of its own in this folder
// and add it to the list in index.js; the Archive section and its nav link
// appear by themselves once there is a project with `archive: true`.
export const drafts = [
  {
    slug: "redacted",
    archive: true,
    title: "Redacted",
    projectType: "Experiential",
    year: "2027",
    tools: ["Figma", "Wireframing"],
    intro: "Placeholder - add a one or two sentence summary of Redacted here.",
    sections: [
      {
        type: "heading",
        text: "The ocean at your fingertips",
      },
      {
        type: "text",
        text: "Placeholder - add the story of Redacted: the problem, what you designed, and what changed because of it.",
      },
    ],
    device: "redacted",
    thumb: "redacted",
  },
  {
    slug: "alia-lavery-com",
    archive: true,
    isSoon: true,
    title: "AliaLavery.com",
    projectType: "Web development",
    year: "2027",
    tools: ["React", "Tailwind CSS", "Figma"],
    intro: "Coming soon.",
    sections: [
      {
        type: "heading",
        text: "From paper to product",
      },
      {
        type: "text",
        text: "An artist's portfolio, built to fit their style.",
      },
    ],
    device: "alia",
    thumb: "moodboard",
  },
  {
    slug: "2d-platformer-game",
    archive: true,
    title: "2D Platformer Game",
    projectType: "Game development",
    year: "2024",
    tools: ["Java", "CityEngine"],
    linkLabel: "View on GitHub",
    linkHref: "https://github.com/pholee/2D-Platformer-Game",
    intro:
      "A short, story-driven platformer retelling Little Red Riding Hood, built solo in Java. I set myself the brief of shipping one complete, playable level with its own art direction, rather than a tech demo.",
    sections: [
      {
        type: "summary",
        role: [
          "Designed and developed the game.",
          "Built it solo in Java.",
        ],
        results: [
          "The game was completed with player movement, simple mechanics and music.",
          "All of the 2D pixel art was hand-drawn and edited.",
        ],
      },
    ],
    device: "platformer",
    thumb: "work/2d-platformer-game/thumb.webp",
  },
  {
    slug: "this-portfolio",
    archive: true,
    title: "This Portfolio",
    projectType: "Web development",
    year: "2024",
    tools: ["React", "JavaScript", "Tailwind CSS", "Figma"],
    linkLabel: "View on GitHub",
    linkHref: "https://github.com/pholee/Online-Portfolio",
    intro:
      "A ground-up rebuild of this site: fewer components, one consistent accent system, and a lot more negative space. Every section pulls from the same small set of tokens rather than being styled screen by screen.",
    sections: [
      {
        type: "summary",
        role: [
          "Designed the UX and developed the site.",
        ],
        results: [
          "The site is a working build in React and JavaScript, styled with Tailwind CSS.",
          "It has been updated, redesigned and refined over two years.",
        ],
      },
    ],
    device: "portfolio",
    thumb: "work/this-portfolio/thumb.webp",
  },
];
