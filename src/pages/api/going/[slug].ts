import type { APIRoute } from "astro";
import { getEntry } from "astro:content";
import { getStore } from "@netlify/blobs";

const store = () => getStore(
    { name: "going", consistency: "strong" }
);

const count = async (slug: string) =>
  (await store().list({ prefix: `${slug}/` })).blobs.length;

const change = (going: boolean): APIRoute => async ({ params, request }) => {
  const slug = params.slug!;
  const event = await getEntry("event", slug);
    if (!event) return new Response(null, { status: 404 });
    if (event.data.eventEndDatetime < new Date()) return new Response(null, { status: 403 });

  const { id } = await request.json().catch(() => ({}));
  if (!/^[0-9a-f-]{36}$/i.test(id ?? "")) return new Response(null, { status: 400 });

  const key = `${slug}/${id}`;
  if (going) await store().set(key, "1");
  else await store().delete(key);

  return Response.json({ count: await count(slug) });
};

export const POST = change(true);
export const DELETE = change(false);