export type WorkCategory = "project" | "idea" | "client" | "job";
export type ProjectTheme = "red" | "blue" | "yellow" | "black";

export interface Work {
  slug: string;
  title: string;
  category: WorkCategory;
  year: number;
  description: string;
  tags: string[];
  cover?: string;
  featured?: boolean;
  client?: string;
  role?: string;
  theme: ProjectTheme;
  content: string;
}

export const CATEGORY_LABELS: Record<WorkCategory, string> = {
  project: "Project",
  idea: "Idea",
  client: "Client Work",
  job: "Past Job",
};
