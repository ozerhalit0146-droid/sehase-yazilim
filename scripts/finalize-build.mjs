import { copyFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const hostingDir = join(root, "dist", ".openai");

await mkdir(hostingDir, { recursive: true });
await copyFile(
  join(root, ".openai", "hosting.json"),
  join(hostingDir, "hosting.json"),
);
