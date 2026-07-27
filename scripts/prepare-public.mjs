import { cp, mkdir, readdir, rm } from "node:fs/promises";
import { extname, join } from "node:path";

const root = process.cwd();
const publicDir = join(root, "public");
const staticExtensions = new Set([".html", ".css", ".js"]);

await rm(publicDir, { recursive: true, force: true });
await mkdir(publicDir, { recursive: true });

for (const entry of await readdir(root, { withFileTypes: true })) {
  if (entry.isFile() && staticExtensions.has(extname(entry.name))) {
    await cp(join(root, entry.name), join(publicDir, entry.name));
  }
}

await cp(join(root, "assets"), join(publicDir, "assets"), { recursive: true });
