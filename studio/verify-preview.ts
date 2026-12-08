import { getCliClient } from "sanity/cli";
import { createReadStream } from "node:fs";
import catalog from "../src/content/catalog.json";
const client = getCliClient({ apiVersion: "2026-12-01" });
const origin = process.env.CMS_TEST_ORIGIN || "http://127.0.0.1:3149";
if (
  client.config().projectId !== "3z2b0jk1" ||
  client.config().dataset !== "preview"
)
  throw Error(
    "This verification only runs against the RevDistrict test project.",
  );
if (!["127.0.0.1", "localhost"].includes(new URL(origin).hostname))
  throw Error(
    "Use the local test website; this script changes and restores preview content.",
  );
const group = catalog.find((g) => g.id === "page")!;
const text = group.fields.find((f) => f.value === "Car people.")!;
const hero = catalog.find((g) => g.id === "hero")!;
const media = hero.fields.find((f) => f.kind === "image")!;
const originalPage = await client.getDocument("content.page");
const originalHero = await client.getDocument("content.hero");
if (!originalPage || !originalHero) throw Error("Seed the test dataset first.");
const asset = await client.assets.upload(
  "image",
  createReadStream("../public/images/hero-film-poster.webp"),
  { filename: "preview-verification-poster.webp" },
);
const changedPage = await client
  .patch(originalPage._id)
  .ifRevisionId(originalPage._rev)
  .set({ [text.id]: "CMS server content verified." })
  .commit();
const changedHero = await client
  .patch(originalHero._id)
  .ifRevisionId(originalHero._rev)
  .set({
    [media.id]: {
      _type: "image",
      asset: { _type: "reference", _ref: asset._id },
    },
  })
  .commit();
console.log(
  "Published a server-rendered text edit and uploaded poster in the private test dataset.",
);
let verified = false;
try {
  const deadline = Date.now() + 90000;
  while (Date.now() < deadline) {
    const html = await fetch(origin).then((r) => r.text());
    if (
      html.includes("CMS server content verified.") &&
      html.includes(asset._id.split("-")[1])
    ) {
      verified = true;
      break;
    }
    await new Promise((resolve) => setTimeout(resolve, 3000));
  }
  if (!verified)
    throw Error(
      "Published text/media did not appear within the cache refresh window.",
    );
  const image = await fetch(asset.url + "?auto=format&w=1920&q=82");
  if (!image.ok || !image.headers.get("content-type")?.startsWith("image/"))
    throw Error("Uploaded image cannot be served.");
  console.log(
    "PASS: server content, client hero media, authenticated dataset reading, CDN image delivery, and cache refresh.",
  );
} finally {
  await client
    .patch(originalPage._id)
    .ifRevisionId(changedPage._rev)
    .set({ [text.id]: originalPage[text.id] })
    .commit();
  await client
    .patch(originalHero._id)
    .ifRevisionId(changedHero._rev)
    .set({ [media.id]: originalHero[media.id] })
    .commit();
  console.log(
    "Restored both original content fields. The test upload remains in the preview media library.",
  );
}
