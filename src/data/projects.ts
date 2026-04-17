export interface Project {
  name: string;
  url?: string;
  date: string; // ISO date "YYYY-MM-DD"
  description?: string;
}

// Add new projects here! Sorted newest-first.
// The "days since" counter automatically uses the most recent entry.
export const projects: Project[] = [
  {
    name: "TerminalFi's unnamed git GUI",
    date: "2026-04-16",
    description:
      '"IDK if there is any desire for a dedicated Git GUI but I am well underway"',
  },
  {
    name: "paper clover's unnamed git client",
    date: "2026-04-16",
    description:
      '"vaguely resembles a git client but i am attempting to make it feel very much not like a git client"',
  },
  {
    name: "GitComet",
    url: "https://github.com/Auto-Explore/GitComet",
    date: "2026-03-15",
    description: "A fast, open-source Git GUI written in Rust with GPUI",
  },
  {
    name: "rgitui",
    url: "https://github.com/noahbclarkson/rgitui",
    date: "2026-03-05",
    description: "A Git TUI/GUI built with GPUI",
  },
  {
    name: "Zed",
    url: "https://github.com/zed-industries/zed",
    date: "2024-01-24",
    description:
      "Does it count? It has commits, diffs, blame... at this point, why not",
  },
];
