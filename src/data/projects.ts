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
];
