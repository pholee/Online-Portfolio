export const interiorDesigner = {
  slug: "interior-designer",
  title: "Interior Designer",
  projectType: "Game UX",
  year: "2026",
  tools: ["Figma"],
  teaser:
    "A short decorating game on Meta Horizon Worlds that I designed from brief to final game, on a tight turnaround of around two months.",
  intro:
    "Interior Designer is a short, 20-minute decorating game on Meta Horizon Worlds. Players earn furniture through a gacha-style system while decorating rooms for a cast of quirky clients.",
  sections: [
    {
      type: "summary",
      role: [
        "Led the design, from brief to final game.",
        "Produced the wireframes and the wireflow for the project kickoff.",
        "Prototyped and refined the room customisation system.",
      ],
      results: [
        "Interior Designer is live on Meta Horizon Worlds.",
        "The team delivered a polished game on a tight turnaround of around two months.",
      ],
    },
    {
      type: "image",
      src: "work/interior-designer/title-art.webp",
      alt: "Interior Designer title art: the game's cast of customers in a furnished room",
      width: 2400,
      height: 1350,
      caption: "Title art",
    },
    { type: "heading", text: "From brief to wireflow" },
    {
      type: "text",
      text: [
        "I started on the project with one game designer and the brief. Working from references to other games, I built up wireframes and worked with the game designer to iron out early UX issues, such as how the game economy would work.",
        "After a week of collaboration, this became a wireflow for the creative director to review, and the starting point for the project kickoff with the wider team.",
      ],
    },
    { type: "heading", text: "The core loop" },
    {
      type: "gallery",
      caption: "The core loop, from a client's brief to their review",
      items: [
        {
          src: "work/interior-designer/screen-1.webp",
          alt: "A customer, Baron Blanket, briefs the player on their living room",
          width: 810,
          height: 1440,
          label: "1 · Brief",
        },
        {
          src: "work/interior-designer/screen-2.webp",
          alt: "A customer reacting to the room with hearts and smiles as it is furnished",
          width: 810,
          height: 1440,
          label: "2 · Reaction",
        },
        {
          src: "work/interior-designer/screen-3.webp",
          alt: "Placing furniture from the inventory, grouped by category",
          width: 810,
          height: 1438,
          label: "3 · Inventory",
        },
        {
          src: "work/interior-designer/screen-4.webp",
          alt: "A lootbox reveal: \"You unboxed 5 items!\"",
          width: 810,
          height: 1440,
          label: "4 · Rewards",
        },
        {
          src: "work/interior-designer/screen-5.webp",
          alt: "The customer review screen with a rating and rewards",
          width: 810,
          height: 1440,
          label: "5 · Review",
        },
      ],
    },
    { type: "heading", text: "Iterating on moving furniture" },
    {
      type: "text",
      text: [
        "The goal of the prototypes was to find what felt and looked best when moving furniture. The first version was clunky, with a large 3D bounding box around each item. Since items couldn't be stacked, the full box wasn't needed, so I confined the placement grid to the floor.",
        "Overlapping items were also hard to notice on a static model, so I added a slight animation and an alert pip to flag them. I spotted these issues in my own testing and while working with the developers as they brought the initial wireflow into the game, alongside our weekly half-hour playtest sessions.",
      ],
    },
    {
      type: "gallery",
      size: "column",
      caption: "Feedback when moving furniture. In the game, the red pip flags two items that overlap.",
      items: [
        {
          src: "work/interior-designer/prototype-start.mp4",
          alt: "First prototype of the feedback shown while moving a bed in edit mode",
          width: 480,
          height: 880,
          loop: true,
          label: "First prototype",
        },
        {
          src: "work/interior-designer/prototype-final.mp4",
          alt: "Final prototype of the feedback shown while moving a bed in edit mode",
          width: 480,
          height: 882,
          loop: true,
          label: "Final prototype",
        },
        {
          src: "work/interior-designer/overlap-in-game.webp",
          alt: "The finished game: a sofa placed over a side table, with a red alert pip and the confirm button faded out",
          width: 540,
          height: 930,
          label: "In the game",
        },
      ],
    },
    {
      type: "text",
      text:
        "Many smaller refinements then added up to a smooth final experience:",
    },
    {
      type: "list",
      items: [
        "Deciding what happens to a misplaced item when the inventory is opened and another item is placed.",
        "Working around edge cases in item placement.",
        "Manually tuning the camera's speed while dragging items.",
      ],
    },
    { type: "heading", text: "The outcome" },
    {
      type: "text",
      text:
        "The full loop shipped: clients brief the player, furniture is unboxed and placed, and each finished room earns a review and rewards. Interior Designer went from brief to launch in around two months and is live on Meta Horizon Worlds.",
    },
    {
      type: "image",
      src: "work/interior-designer/gameplay.mp4",
      alt: "Gameplay recording of Interior Designer",
      width: 540,
      height: 930,
      size: "phone",
      poster: "work/interior-designer/gameplay-poster.webp",
      caption: "Gameplay walkthrough (5 min)",
    },
    { type: "heading", text: "What I learned" },
    {
      type: "text",
      text:
        "Some problems only show up once things move. Overlapping items were easy to miss on a static model, and the first bounding box only felt clunky when I dragged an item around. Prototyping the interaction, then testing it in the game with the developers, showed me what a wireflow couldn't.",
    },
  ],
  device: "interior",
  thumb: "work/interior-designer/thumb.webp",
};
