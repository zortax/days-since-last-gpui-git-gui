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
      "No name, no repo, just vibes and a screenshot dropped in Discord",
  },
  {
    name: "paper clover's unnamed git client",
    date: "2026-04-16",
    description:
      "Insists it's not a git client. It's a git client.",
  },
  {
    name: "GitComet",
    url: "https://github.com/Auto-Explore/GitComet",
    date: "2026-03-15",
    description: "The one that made it to Hacker News and started the trend",
  },
  {
    name: "rgitui",
    url: "https://github.com/noahbclarkson/rgitui",
    date: "2026-03-05",
    description: "Don't let the name fool you, it's a GUI. We checked.",
  },
  {
    name: "Zed",
    url: "https://github.com/zed-industries/zed",
    date: "2024-01-24",
    description:
      "Technically a code editor, but it keeps adding git features so honestly who knows anymore",
  },
];
