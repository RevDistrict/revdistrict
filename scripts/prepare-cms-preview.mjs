import { cp, mkdir, writeFile, readFile } from "node:fs/promises";
import path from "node:path";
const destination = path.resolve(".cache/personal-preview");
await mkdir(destination, { recursive: true });
for (const file of [
  "src",
  "public",
  "scripts",
  "package.json",
  "package-lock.json",
  "next.config.ts",
  "tsconfig.json",
  "eslint.config.mjs",
]) {
  await cp(file, path.join(destination, file), { recursive: true });
}
await writeFile(
  path.join(destination, "vercel.json"),
  await readFile("vercel.cms-preview.json"),
);
console.log(
  "Prepared isolated deployment sources in .cache/personal-preview. No credentials, local environments, or production Vercel configuration copied.",
);
console.log(
  "Deploy from that directory with: vercel deploy --project revdistrict-cms-preview --scope xian89 --environment preview --yes",
);
