import catalog from "./catalog.json";
import { safeContentUrl, type ContentValues } from "./values";
export function resolveContent(documents: unknown): ContentValues {
  const values: ContentValues = {};
  if (!Array.isArray(documents)) return values;
  for (const group of catalog) {
    const doc = documents.find(
      (d) =>
        d &&
        d._id === `content.${group.id}` &&
        d._type === `content_${group.id.replaceAll("-", "_")}`,
    );
    if (!doc) continue;
    for (const field of group.fields) {
      let value: unknown = doc[field.id];
      if (field.kind === "image" || field.kind === "video") {
        const media = value as
          { asset?: { _ref?: string }; path?: string } | undefined;
        const ref = media?.asset?._ref;
        if (ref && typeof ref === "string") {
          const project = process.env.SANITY_PROJECT_ID;
          const dataset = process.env.SANITY_DATASET;
          const match =
            /^(image|file)-([a-f0-9]+)(?:-(\d+x\d+))?-([a-z0-9]+)$/.exec(ref);
          if (match && project && dataset) {
            value = `https://cdn.sanity.io/${match[1] === "image" ? "images" : "files"}/${project}/${dataset}/${match[2]}${match[3] ? "-" + match[3] : ""}.${match[4]}`;
            if (match[1] === "image")
              value += `?auto=format&w=${field.imageWidth}&q=82`;
          } else value = undefined;
        } else value = media?.path;
      }
      if (
        typeof value !== "string" ||
        !value.trim() ||
        value.length > field.maxLength
      )
        continue;
      if (
        field.kind !== "text" &&
        !safeContentUrl(value, field.kind !== "link")
      )
        continue;
      const slots = field.value.match(/\{\d+\}/g) || [];
      if (slots.some((slot) => !value.includes(slot))) continue;
      if (
        group.id === "seo" &&
        field.id === "template" &&
        !value.includes("%s")
      )
        continue;
      if (value !== field.value) values[`${group.id}.${field.id}`] = value;
    }
  }
  return values;
}
