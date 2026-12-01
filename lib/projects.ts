import fs from "node:fs";
import path from "node:path";
import { projects, type Project } from "@/data/projects";

const IMAGE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif"]);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectScreenshots(slug: string): string[] {
  const safeSlug = path.basename(slug);
  const directoryPath = path.join(
    process.cwd(),
    "public",
    "projects",
    safeSlug
  );

  if (!fs.existsSync(directoryPath)) {
    return [];
  }

  try {
    const entries = fs.readdirSync(directoryPath, { withFileTypes: true });
    return entries
      .filter((entry) => {
        if (!entry.isFile()) return false;
        const ext = path.extname(entry.name).toLowerCase();
        return IMAGE_EXTENSIONS.has(ext);
      })
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b))
      .map((fileName) => `/projects/${safeSlug}/${fileName}`);
  } catch {
    return [];
  }
}
