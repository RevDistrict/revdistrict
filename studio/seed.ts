import { getCliClient } from "sanity/cli";
import catalog from "../src/content/catalog.json";
const client = getCliClient({ apiVersion: "2026-12-01" });
if (client.config().dataset !== "preview")
  throw new Error("Seed is restricted to the preview dataset.");
let tx = client.transaction();
for (const group of catalog) {
  const fields = Object.fromEntries(
    group.fields.map((f) => [
      f.id,
      f.kind === "image" || f.kind === "video"
        ? { _type: f.kind === "image" ? "image" : "file", path: f.value }
        : f.value,
    ]),
  );
  tx = tx
    .createIfNotExists({
      _id: `content.${group.id}`,
      _type: `content_${group.id.replaceAll("-", "_")}`,
      ...fields,
    })
    .patch(`content.${group.id}`, (p) => p.setIfMissing(fields));
}
await tx.commit();
console.log(
  `Seeded ${catalog.length} content groups without overwriting existing edits.`,
);
