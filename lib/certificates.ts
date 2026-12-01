import fs from "node:fs";
import path from "node:path";

const SUPPORTED_EXTENSIONS = [".pdf", ".png", ".jpg", ".jpeg", ".webp"] as const;

export function resolveCertificateFile(configuredFile?: string): string | null {
  const raw = configuredFile?.trim();
  if (!raw) return null;

  const publicDir = path.resolve(process.cwd(), "public");
  const relative = raw.replace(/^\/+/, "");
  const directPath = path.resolve(publicDir, relative);

  if (!directPath.startsWith(publicDir + path.sep)) {
    return null;
  }

  if (fs.existsSync(directPath) && fs.statSync(directPath).isFile()) {
    return `/${relative.replace(/\\/g, "/")}`;
  }

  // Fallback: check matching base name with .pdf, .png, .jpg, .jpeg, .webp in the same folder
  const parsed = path.parse(directPath);
  const baseTarget = path.join(parsed.dir, parsed.name);

  for (const ext of SUPPORTED_EXTENSIONS) {
    const candidate = `${baseTarget}${ext}`;
    if (
      candidate.startsWith(publicDir + path.sep) &&
      fs.existsSync(candidate) &&
      fs.statSync(candidate).isFile()
    ) {
      const rel = path.relative(publicDir, candidate).replace(/\\/g, "/");
      return `/${rel}`;
    }
  }

  return null;
}
