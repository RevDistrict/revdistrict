import test from "node:test";
import assert from "node:assert/strict";
import { contentReader, safeContentUrl } from "../src/content/values";
import { resolveContent } from "../src/content/resolve";
import catalog from "../src/content/catalog.json";

test("editable messages interpolate vehicle names without rendering token placeholders", () => {
  const c = contentReader({});
  assert.equal(
    c("message", "Interested in {0}. Photo {1} of {2}.", [
      "Acura Integra",
      1,
      4,
    ]),
    "Interested in Acura Integra. Photo 1 of 4.",
  );
  assert.equal(
    contentReader({ message: "Ask about {0}" })("message", "Default", [
      "Acura",
    ]),
    "Ask about Acura",
  );
});
test("CMS accepts only known published singleton content and preserves defaults for malformed values", () => {
  const group = catalog.find((g) => g.id === "hero")!;
  const text = group.fields.find((f) => f.kind === "text")!;
  const link = group.fields.find((f) => f.kind === "link")!;
  const result = resolveContent([
    {
      _id: "content.hero",
      _type: "content_hero",
      [text.id]: "A new headline",
      [link.id]: "javascript:alert(1)",
      unknown: "bad",
    },
    {
      _id: "drafts.content.hero",
      _type: "content_hero",
      [text.id]: "Draft headline",
    },
  ]);
  assert.equal(result[`hero.${text.id}`], "A new headline");
  assert.equal(result[`hero.${link.id}`], undefined);
  assert.equal(result["hero.unknown"], undefined);
  assert.deepEqual(resolveContent(null), {});
  assert.deepEqual(
    resolveContent([
      { _id: "content.hero", _type: "wrong", [text.id]: "oops" },
    ]),
    {},
  );
});
test("unsafe links and protocol-relative media cannot be published to the website", () => {
  for (const url of [
    "javascript:alert(1)",
    "data:text/html,test",
    "//evil.example",
    "/\\evil.example",
    "https://user:secret@example.com",
    "http://example.com",
  ])
    assert.equal(safeContentUrl(url), false, url);
  for (const url of [
    "/inventory",
    "#inquire",
    "https://example.com/car",
    "tel:+18019068111",
    "mailto:team@example.com",
  ])
    assert.equal(safeContentUrl(url), true, url);
  assert.equal(safeContentUrl("mailto:team@example.com", true), false);
});
test("seeded content resolves to original fallbacks without sending duplicated content to clients", () => {
  const docs = catalog.map((g) => ({
    _id: `content.${g.id}`,
    _type: `content_${g.id.replaceAll("-", "_")}`,
    ...Object.fromEntries(
      g.fields.map((f) => [
        f.id,
        ["image", "video"].includes(f.kind) ? { path: f.value } : f.value,
      ]),
    ),
  }));
  assert.deepEqual(resolveContent(docs), {});
});

test("sample inventory mode is opt-in and cannot activate in production", async () => {
  const { cmsDemoEnabled } = await import("../src/lib/cms-demo");
  assert.equal(
    cmsDemoEnabled({ RD_CMS_DEMO: "true", VERCEL_ENV: "preview" }),
    true,
  );
  assert.equal(
    cmsDemoEnabled({ RD_CMS_DEMO: "true", VERCEL_ENV: "production" }),
    false,
  );
  assert.equal(cmsDemoEnabled({ VERCEL_ENV: "preview" }), false);
});

test("demo listings send only a summary while retaining the full photo count", async () => {
  const { summarizeDemoVehicle } = await import("../src/lib/cms-demo");
  const summary = summarizeDemoVehicle({
    images: ["first.jpg", "second.jpg"],
    description: ["A long description"],
    equipment: { Interior: ["A long equipment list"] },
  });
  assert.deepEqual(summary.images, ["first.jpg"]);
  assert.equal(summary.photoCount, 2);
  assert.deepEqual(summary.description, []);
  assert.deepEqual(summary.equipment, {});
});
