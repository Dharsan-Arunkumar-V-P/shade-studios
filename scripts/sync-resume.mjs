import { copyFile, mkdir, readdir, stat } from "node:fs/promises";
import { join, resolve } from "node:path";

const sourceDir = resolve(process.argv[2] ?? "C:/Users/shade/Desktop/resume_core");
const destination = resolve("public/documents/dharsan-shade-resume.pdf");

const entries = await readdir(sourceDir, { withFileTypes: true });
const candidates = [];
for (const entry of entries) {
  if (!entry.isFile() || !entry.name.toLowerCase().endsWith(".pdf")) continue;
  const path = join(sourceDir, entry.name);
  const info = await stat(path);
  if (info.size > 0) candidates.push({ path, name: entry.name });
}

if (candidates.length !== 1) {
  console.error(`Expected exactly one PDF in ${sourceDir}; found ${candidates.length}.`);
  console.error("Keep only the approved current résumé PDF in the folder, or pass its containing folder as the first argument.");
  process.exit(1);
}

await mkdir(join(process.cwd(), "public/documents"), { recursive: true });
await copyFile(candidates[0].path, destination);
console.log(`Synced ${candidates[0].name} -> public/documents/dharsan-shade-resume.pdf`);
