export interface Project {
  name: string;
  url?: string;
  date: string; // ISO date "YYYY-MM-DD"
  description?: string;
}

// Add new projects here! Order doesn't matter — they're sorted by date automatically.
const unsorted: Project[] = [
  {
    name: "TerminalFi's unnamed git GUI",
    date: "2026-04-17",
    description:
      "No name, no repo, just vibes and a screenshot dropped in Discord",
  },
  {
    name: "paper clover's unnamed git client",
    date: "2026-04-17",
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
    name: "Hunk",
    url: "https://github.com/smolcars/hunk",
    date: "2026-02-24",
    description:
      "A diff viewer that accidentally grew git features. Also does vibe engineering, apparently.",
  },
  {
    name: "Arbor",
    url: "https://github.com/penso/arbor",
    date: "2026-03-04",
    description:
      "An agentic coding app that just happens to ship worktrees, diffs, and terminals. Totally not a git GUI.",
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

export const projects = unsorted.sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
);
