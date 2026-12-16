export const koffeekickstartNet = {
  slug: "koffeekickstart-net",
  title: "koffeekickstart.net",
  projectType: "Web UX and build",
  year: "2026",
  tools: ["Figma", "React"],
  teaser:
    "An in-house onboarding platform I designed and built for Koffeecup, giving every new hire the same start.",
  intro:
    "Koffeecup is an interactive studio of 50+ people working across the UK, Poland and France. I designed and built koffeekickstart.net, an onboarding platform that gave every new hire the same start, whichever team they joined.",
  sections: [
    {
      type: "summary",
      role: [
        "Ran discovery research with recent hires.",
        "Designed the wireframes and UI in Figma.",
        "Built the site in React, integrated with Notion, HiBob and Google.",
      ],
      results: [
        "Every new starter followed one onboarding path, across three countries.",
        "HR was notified automatically whenever onboarding was completed.",
      ],
    },
    { type: "heading", text: "A new starter's first month depended on which team they joined" },
    {
      type: "text",
      text: [
        "Too many new hires were leaving early, and onboarding had never been standardised. Each department lead was trusted to run their own, so what a new starter learnt, and when, varied from team to team.",
        "HR asked me to design and build one in-house platform that introduced past products, set out the logins and tech each person needed, and pointed people to their department's tutorials. It had to connect to Notion, HiBob and Google, and feel branded and stylish enough to reflect the studio.",
      ],
    },
    { type: "heading", text: "Three needs, three pages" },
    {
      type: "text",
      text: [
        "Before designing anything, I surveyed four recent hires about what they wished they'd had in their first weeks. With such a small sample, it was a quick discovery step rather than conclusive research. Given more time, I would have followed up with interviews in each department and country.",
        "Even so, three needs came up consistently, and I turned each one into its own page.",
      ],
    },
    {
      type: "needs",
      items: [
        {
          need: "One place to track tasks",
          text: "Tasks had to be pieced together from emails and Slack messages.",
          page: "Checklist",
        },
        {
          need: "A clear reading list",
          text: "Koffeecup had hundreds of Notion documents, and new starters needed to know which were relevant to them.",
          page: "Documents",
        },
        {
          need: "A way to get to know the team",
          text: "Who they would be working with, and who was nearby, in a company spread across three countries.",
          page: "Team",
        },
      ],
    },
    { type: "heading", text: "Designed in Figma, built in React" },
    {
      type: "text",
      text:
        "HR's brief only asked for an onboarding website with integration, so the structure, design and build were my own decisions. I wireframed the site in Figma before building it in React, and HR reviewed the platform as it came together.",
    },
    {
      type: "gallery",
      items: [
        {
          src: "work/koffeekickstart-net/home.webp",
          alt: "The home page, headed \"Kickstarting your journey\", with a line-up of illustrated characters",
          width: 2400,
          height: 1535,
          label: "Home page",
        },
        {
          src: "work/koffeekickstart-net/mobile-checklist.webp",
          alt: "The onboarding checklist on mobile, 17% complete, with hardware tasks to tick off",
          width: 1002,
          height: 2108,
          label: "Checklist on mobile",
        },
      ],
    },
    { type: "heading", text: "Connected to the tools the studio already used" },
    {
      type: "text",
      text:
        "The platform drew on the systems the company already used, so its information came together in one place. Alongside the three core pages, an HR page holds each new starter's personal details, role and office.",
    },
    {
      type: "flow",
      from: { label: "Existing systems", items: [{ title: "Notion" }, { title: "HiBob" }, { title: "Google" }] },
      product: { title: "koffeekickstart.net", text: "Checklist, Documents, Team and HR" },
      to: {
        label: "Who it helps",
        items: [
          { title: "New starters", text: "One path, whichever team they join" },
          { title: "HR", text: "An email when someone completes onboarding" },
        ],
      },
    },
    {
      type: "image",
      src: "work/koffeekickstart-net/hr.webp",
      alt: "The HR page, showing a new starter's personal details, role and office, with private fields covered",
      width: 2400,
      height: 1481,
      caption: "The HR page, with private details covered",
    },
    { type: "heading", text: "The outcome" },
    {
      type: "text",
      text: [
        "All three needs from the survey shipped as pages on the platform. As a result, every new starter followed the same onboarding path, and HR received an email whenever someone completed it, giving them visibility of every step along the way.",
        "When I presented the platform to my line manager, they described the integration as beyond expectation and said they were looking forward to using it.",
      ],
    },
    { type: "heading", text: "What I'd measure" },
    {
      type: "text",
      text:
        "The platform had not been running long enough to measure its impact. To judge whether it worked, I would track:",
    },
    {
      type: "list",
      items: [
        "First-month turnover, compared with the rate before the platform existed.",
        "Checklist completion rate: how many new starters finished every task.",
        "Time to complete onboarding, from first login to the final checklist item.",
        "A short survey at the end of each new starter's first month, repeating the discovery questions to see whether the original needs had been met.",
      ],
    },
    { type: "heading", text: "What I learned" },
    {
      type: "text",
      text:
        "A small amount of research can still give a project its shape. Four survey responses weren't enough to prove anything, but they turned an open brief into three clear needs, and those needs became the structure of the site.",
    },
  ],
  device: "koffee",
};
