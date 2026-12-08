import {
  defineConfig,
  defineType,
  defineField,
  type Rule,
  type FieldDefinition,
  type ValidationContext,
} from "sanity";
import { structureTool, type StructureBuilder } from "sanity/structure";
import catalog from "../src/content/catalog.json";
import { safeContentUrl } from "../src/content/values";

const projectId = process.env.SANITY_STUDIO_PROJECT_ID;
if (!projectId)
  throw new Error("Set SANITY_STUDIO_PROJECT_ID in studio/.env.local");
const typeName = (id: string) => `content_${id.replaceAll("-", "_")}`;
const schemas = catalog.map((group) =>
  defineType({
    name: typeName(group.id),
    title: group.title,
    type: "document",
    groups: [
      { name: "content", title: "Text", default: true },
      { name: "media", title: "Photos & videos" },
      { name: "links", title: "Links" },
      { name: "accessibility", title: "Accessibility" },
      { name: "seo", title: "Search & sharing" },
    ],
    fields: group.fields.map((field) =>
      defineField({
        name: field.id,
        title: field.title,
        group: field.group,
        description: `Original: ${field.value.slice(0, 220)}${["image", "video"].includes(field.kind) ? " — Upload a replacement, or keep the original website path." : ""}`,
        ...(field.kind === "image"
          ? {
              type: "image",
              options: {
                accept: "image/jpeg,image/png,image/webp",
              },
              fields: [
                {
                  name: "path",
                  title: "Original website image path",
                  type: "string",
                },
              ],
            }
          : field.kind === "video"
            ? {
                type: "file",
                options: { accept: "video/mp4" },
                fields: [
                  {
                    name: "path",
                    title: "Original website video path",
                    type: "string",
                  },
                ],
              }
            : {
                type:
                  field.kind === "link"
                    ? "string"
                    : field.value.length > 100
                      ? "text"
                      : "string",
                ...(field.value.length > 100 ? { rows: 4 } : {}),
              }),
        validation: (rule: Rule) =>
          rule.custom(async (value: unknown, context: ValidationContext) => {
            if (field.kind === "image" || field.kind === "video") {
              const media = value as
                { asset?: { _ref?: string }; path?: string } | undefined;
              if (!media?.asset?._ref && !media?.path)
                return "Choose an asset or keep the original path.";
              if (media?.path && !safeContentUrl(media.path, true))
                return "Use a website path or HTTPS URL.";
              if (media?.asset?._ref) {
                const asset = await context
                  .getClient({ apiVersion: "2026-12-01" })
                  .fetch<{ size?: number; mimeType?: string } | null>(
                    "*[_id == $id][0]{size,mimeType}",
                    { id: media.asset._ref },
                  );
                if (!asset) return "This upload is not available yet.";
                const limit = field.kind === "image" ? 10 : 80;
                if ((asset.size || 0) > limit * 1024 * 1024)
                  return `Keep this upload below ${limit} MB for fast loading.`;
                if (
                  field.kind === "image" &&
                  !["image/jpeg", "image/png", "image/webp"].includes(
                    asset.mimeType || "",
                  )
                )
                  return "Upload a JPEG, PNG or WebP image.";
                if (field.kind === "video" && asset.mimeType !== "video/mp4")
                  return "Upload an MP4 video.";
              }
              return true;
            }
            if (typeof value !== "string" || !value.trim())
              return "This field cannot be empty.";
            if (value.length > field.maxLength)
              return "Please shorten this content to fit the layout.";
            if (field.kind === "link" && !safeContentUrl(value))
              return "Use a relative path, HTTPS, mailto, tel, or sms link.";
            for (const slot of field.value.match(/\{\d+\}/g) || []) {
              if (!value.includes(slot))
                return `Keep the ${slot} placeholder for the vehicle or photo details.`;
            }
            if (
              group.id === "seo" &&
              field.id === "template" &&
              !value.includes("%s")
            )
              return "Keep %s for each page title.";
            return true;
          }),
      } as FieldDefinition),
    ),
    preview: {
      prepare: () => ({
        title: group.title,
        subtitle: "RevDistrict test website",
      }),
    },
  }),
);
const pageIds = [
  "page",
  "inventory",
  "inventory-vehicle-detail",
  "financing",
  "financing-apply",
  "financing-terms",
  "consignment",
  "sell-your-vehicle",
  "our-story",
  "contact-us",
  "contact-us-text",
  "privacy-policy",
  "terms",
];
const item = (S: StructureBuilder, g: (typeof catalog)[number]) =>
  S.listItem()
    .id(`content.${g.id}`)
    .title(g.title)
    .child(
      S.document()
        .schemaType(typeName(g.id))
        .documentId(`content.${g.id}`)
        .title(g.title),
    );
export default defineConfig({
  name: "revdistrict-preview",
  title: "RevDistrict · Test content",
  projectId,
  dataset: process.env.SANITY_STUDIO_DATASET || "preview",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Website content")
          .items([
            S.listItem()
              .title("Pages")
              .child(
                S.list()
                  .title("Pages")
                  .items(
                    catalog
                      .filter((g) => pageIds.includes(g.id))
                      .map((g) => item(S, g)),
                  ),
              ),
            S.listItem()
              .title("Shared sections & settings")
              .child(
                S.list()
                  .title("Shared sections & settings")
                  .items(
                    catalog
                      .filter((g) => !pageIds.includes(g.id))
                      .map((g) => item(S, g)),
                  ),
              ),
          ]),
    }),
  ],
  schema: { types: schemas, templates: [] },
  document: {
    actions: (prev) =>
      prev.filter(
        (action) =>
          !["delete", "duplicate", "unpublish"].includes(action.action || ""),
      ),
    newDocumentOptions: () => [],
  },
});
