import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Work, WorkCategory, ProjectTheme } from "./types";

export type { Work, WorkCategory, ProjectTheme };
export { CATEGORY_LABELS } from "./types";

const WORKS_DIR = path.join(process.cwd(), "content/works");

export function getAllWorks(): Work[] {
  if (!fs.existsSync(WORKS_DIR)) return [];

  const files = fs.readdirSync(WORKS_DIR).filter((f) => f.endsWith(".mdx"));

  return files
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const raw = fs.readFileSync(path.join(WORKS_DIR, file), "utf-8");
      const { data, content } = matter(raw);

      return {
        slug,
        title: data.title ?? slug,
        category: data.category ?? "project",
        year: data.year ?? new Date().getFullYear(),
        description: data.description ?? "",
        tags: data.tags ?? [],
        cover: data.cover ?? null,
        featured: data.featured ?? false,
        client: data.client ?? null,
        role: data.role ?? null,
        theme: (data.theme as ProjectTheme) ?? "red",
        content,
      } as Work;
    })
    .sort((a, b) => b.year - a.year);
}

export function getWorkBySlug(slug: string): Work | null {
  const filePath = path.join(WORKS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: data.title ?? slug,
    category: data.category ?? "project",
    year: data.year ?? new Date().getFullYear(),
    description: data.description ?? "",
    tags: data.tags ?? [],
    cover: data.cover ?? null,
    featured: data.featured ?? false,
    client: data.client ?? null,
    role: data.role ?? null,
    theme: (data.theme as ProjectTheme) ?? "red",
    content,
  };
}
