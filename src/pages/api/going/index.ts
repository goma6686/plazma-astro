import type { APIRoute } from "astro";
import { getStore } from "@netlify/blobs";

export const GET: APIRoute = async () => {
  const { blobs } = await getStore({ name: "going", consistency: "strong" }).list();
  const counts: Record<string, number> = {};
  for (const { key } of blobs) {
    const slug = key.split("/")[0];
    counts[slug] = (counts[slug] ?? 0) + 1;
  }
  return Response.json(counts);
};