import "server-only";
import { cache } from "react";
import { contentReader } from "./values";
import { resolveContent } from "./resolve";
import catalog from "./catalog.json";

export const getContentValues = cache(async () => {
  const project = process.env.SANITY_PROJECT_ID;
  const dataset = process.env.SANITY_DATASET;
  const token = process.env.SANITY_API_READ_TOKEN;
  if (!project || !dataset || !token) return {};
  if (!/^[a-z0-9]+$/.test(project) || !/^[a-z0-9_-]+$/.test(dataset)) return {};
  // Only published website content. The private dataset's read token stays on the server.
  const ids = catalog.map((g) => `content.${g.id}`);
  const query = `*[_id in ${JSON.stringify(ids)}][0...${ids.length}]{...}`;
  const url = `https://${project}.api.sanity.io/v2026-12-01/data/query/${dataset}?perspective=published&query=${encodeURIComponent(query)}`;
  try {
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "force-cache",
      next: { revalidate: 60, tags: ["site-content"] },
      signal: AbortSignal.timeout(2500),
    });
    if (!response.ok) throw new Error("Content unavailable");
    const body = await response.json();
    return resolveContent(body.result);
  } catch {
    console.warn("cms.content_unavailable: using built-in website content");
    return {};
  }
});
export async function getContent() {
  return contentReader(await getContentValues());
}
export function clientContent(values: Record<string, string>) {
  const groups = new Set(catalog.filter((g) => g.client).map((g) => g.id));
  return Object.fromEntries(
    Object.entries(values).filter(([key]) => groups.has(key.split(".")[0])),
  );
}
