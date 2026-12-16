export const starCity = {
  slug: "star-city",
  title: "Star City",
  projectType: "Game UX",
  year: "2025",
  tools: ["Figma"],
  linkLabel: "Play in Meta Horizon Worlds",
  linkHref: "https://horizon.meta.com/world/1210055420890187/?hwsh=JyKmhJIgPZ",
  teaser:
    "Adapting a cosy VR life-sim on Meta Horizon Worlds into a game that feels at home on a phone.",
  intro:
    "Star City is a cosy life-sim on Meta Horizon Worlds. Originally built for VR, it needed to become mobile-first, so I redesigned its menus, controls and mini-games for touch.",
  sections: [
    {
      type: "summary",
      role: [
        "Designed the VR controller mapping flow and redesigned the VR onboarding.",
        "Took over the mobile UX, redesigning flows, menus, controls and mini-games.",
        "Took part in weekly playtests with the team.",
      ],
      results: [
        "Star City is live on mobile on Meta Horizon Worlds.",
        "In a playtest with ~10 players aged 14–16, it was voted the most visually appealing and easiest to understand, against ~5 top-performing games on the platform.",
      ],
    },
    {
      type: "heading",
      text: "From VR to mobile-first",
    },
    {
      type: "text",
      text: [
        "I joined Star City towards the end of its VR lifecycle and inherited the existing VR screens. In that final stretch, I designed the controller mapping flow and redesigned the VR onboarding, before taking over the mobile work.",
        "From there, the task was to review the existing flows and wireframes, add the affordances mobile players needed, and update the design to suit a phone screen.",
      ],
    },
    {
      type: "heading",
      text: "Reviewing the flows",
    },
    {
      type: "text",
      text: "Interfaces built for VR can assume a player who looks around freely and points with a controller. On a phone, every action has to be clear at a glance and reachable with a thumb on a much smaller screen. I worked through the game's existing flows, from the HUD and its menus to systems such as player needs and constellations, to find where interactions would break down on touch.",
    },
    {
      type: "scroll",
      src: "work/star-city/needs-wireflow.webp",
      alt: "Wireflow of the needs, notification and player engagement systems",
      width: 6438,
      height: 1400,
      focus: [0.055, 0.8],
      caption: "Needs system wireflow",
    },
    {
      type: "image",
      src: "work/star-city/vr-hud.webp",
      alt: "VR HUD navigation map",
      width: 2400,
      height: 1160,
      fullSrc: "work/star-city/vr-hud-full.webp",
      mobileWidth: 1700,
      focus: [0.45, 0.35],
      caption: "VR HUD: navigation map",
    },
    {
      type: "image",
      src: "work/star-city/vr-hud-menu.webp",
      alt: "VR HUD bottom menu navigation flows",
      width: 2400,
      height: 1496,
      fullSrc: "work/star-city/vr-hud-menu-full.webp",
      mobileWidth: 2400,
      focus: [0.25, 0.1],
      caption: "VR HUD: bottom menu flows",
    },
    {
      type: "heading",
      text: "Redesigning menus for touch",
    },
    {
      type: "text",
      text: [
        "In VR, menus floated in space or sat within the game world itself, and many actions were mapped to the controller's physical buttons. A phone has no such buttons, so every action needed something on screen to tap.",
        "I remapped the controls to on-screen buttons, redesigned the menus for tap and swipe, and moved key menus to full screen, a pattern that works on a phone but would feel uncomfortable in VR. I also made interactive items larger and added more visual feedback. In VR, that level of feedback would disorient players; on a small screen, it makes clear what can be tapped and what has just happened.",
      ],
    },
    {
      type: "compare",
      caption: "HUD wireframe and the in-game HUD",
      before: {
        src: "work/star-city/hud-wireframe.webp",
        alt: "Greyscale HUD wireframe with placeholder tasks and controls",
        width: 1704,
        height: 788,
        label: "Wireframe",
      },
      after: {
        src: "work/star-city/environment.webp",
        alt: "The HUD in the game environment",
        width: 1600,
        height: 735,
        label: "In game",
      },
    },
    {
      type: "image",
      src: "work/star-city/fame.webp",
      alt: "The Fame screen: level 7 \"Star City Legend\" with unlockable cars and houses",
      width: 1226,
      height: 563,
      size: "column",
      caption: "The Fame menu, full screen on mobile",
    },
    { type: "heading", text: "Rethinking the mini-games" },
    {
      type: "text",
      text:
        "Some mini-games relied on physical motion. Sweeping and cleaning worked by moving the controllers in VR, which has no equivalent on a phone. Rather than port it across, I designed a new timed mini-game for mobile to keep that moment of delight.",
    },
    { type: "heading", text: "Testing with players" },
    {
      type: "text",
      text:
        "We held weekly half-hour playtest sessions throughout development. Before launch, Star City was also tested with its target audience. Around 10 players aged 14–16 compared it with around five other top-performing games on the platform, and voted its environment the most visually appealing and the easiest to understand.",
    },
    { type: "heading", text: "The outcome" },
    {
      type: "text",
      text:
        "Star City is now live on mobile on Meta Horizon Worlds, with its menus, controls and mini-games redesigned for touch. In the test before launch, its target audience found it the easiest to understand of the games they compared.",
    },
    { type: "heading", text: "What I learned" },
    {
      type: "text",
      text:
        "I was surprised by how different the affordances are. In VR, we wanted players to feel they could grab anything, just as in real life. On mobile, the same game needed larger items, a button for every action, full-screen menus and more visual feedback. Adapting it meant rethinking the interactions themselves, not just resizing the screens.",
    },
  ],
  device: "starCity",
  thumb: "work/star-city/thumb.webp",
};
