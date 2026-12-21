import fs from "node:fs";
import path from "node:path";
import { projects, type Project } from "@/data/projects";

const IMAGE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif"]);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

function normalizeImagePaths(images?: string[]): string[] {
  if (!Array.isArray(images) || images.length === 0) {
    return [];
  }

  const normalized = images
    .map((src) => src.trim())
    .filter(
      (src) =>
        src.length > 0 &&
        src.startsWith("/") &&
        !src.startsWith("//") &&
        !src.includes("..")
    );

  return Array.from(new Set(normalized));
}

function getFolderScreenshots(slug: string): string[] {
  const safeSlug = path.basename(slug);
  if (!safeSlug || safeSlug !== slug) {
    return [];
  }

  const projectsRoot = path.join(process.cwd(), "public", "projects");
  if (!fs.existsSync(projectsRoot)) {
    return [];
  }

  try {
    // Enforce exact case-sensitive folder matching (matches Vercel/Linux behavior).
    const rootEntries = fs.readdirSync(projectsRoot, { withFileTypes: true });
    const matchingFolder = rootEntries.find(
      (entry) => entry.isDirectory() && entry.name === safeSlug
    );
    if (!matchingFolder) {
      return [];
    }

    const directoryPath = path.join(projectsRoot, matchingFolder.name);
    const entries = fs.readdirSync(directoryPath, { withFileTypes: true });
    return entries
      .filter((entry) => {
        if (!entry.isFile()) return false;
        const ext = path.extname(entry.name).toLowerCase();
        return IMAGE_EXTENSIONS.has(ext);
      })
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((fileName) => `/projects/${matchingFolder.name}/${fileName}`);
  } catch {
    return [];
  }
}

export function getProjectScreenshots(
  slugOrProject: string | Pick<Project, "slug" | "images">
): string[] {
  if (typeof slugOrProject === "string") {
    return getFolderScreenshots(slugOrProject);
  }

  const explicitImages = normalizeImagePaths(slugOrProject.images);
  if (explicitImages.length > 0) {
    return explicitImages;
  }

  return getFolderScreenshots(slugOrProject.slug);
}
