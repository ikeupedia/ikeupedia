const NV = "2022-06-28";
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });

async function notion(path: string, method = "GET", body?: unknown) {
  const tok = Deno.env.get("NOTION_TOKEN");
  if (!tok) throw new Error("NOTION_TOKEN is missing");
  for (let i = 0; i < 4; i++) {
    const r = await fetch("https://api.notion.com/v1/" + path, { method, headers: { Authorization: "Bearer " + tok, "Notion-Version": NV, "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
    if (r.status === 429) { await new Promise((ok) => setTimeout(ok, 1000 * (i + 1))); continue; }
    const d = await r.json();
    if (!r.ok) throw new Error(d.message || "Notion error " + r.status);
    return d;
  }
  throw new Error("Notion is busy, try again in a minute");
}
async function all(path: string, method = "GET", body: Record<string, unknown> = {}) {
  let out: any[] = [], cur: string | undefined;
  do {
    const d = method === "GET" ? await notion(path + (path.includes("?") ? "&" : "?") + "page_size=100" + (cur ? "&start_cursor=" + cur : "")) : await notion(path, "POST", { ...body, page_size: 100, ...(cur ? { start_cursor: cur } : {}) });
    out = out.concat(d.results); cur = d.has_more ? d.next_cursor : undefined;
  } while (cur);
  return out;
}
async function pool<T, R>(items: T[], n: number, fn: (x: T) => Promise<R>) {
  const res: R[] = new Array(items.length); let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => { while (i < items.length) { const k = i++; res[k] = await fn(items[k]); } }));
  return res;
}
const txt = (p: any) => (p?.title || p?.rich_text || []).map((t: any) => t.plain_text).join("");
const title = (pg: any) => { for (const v of Object.values(pg.properties || {}) as any[]) if (v.type === "title") return txt(v); return ""; };

async function isAdmin(req: Request) {
  const auth = req.headers.get("Authorization") || "";
  const r = await fetch(Deno.env.get("SUPABASE_URL") + "/rest/v1/rpc/is_admin", { method: "POST", headers: { apikey: Deno.env.get("SUPABASE_ANON_KEY") || "", Authorization: auth, "Content-Type": "application/json" }, body: "{}" });
  return r.ok && (await r.json()) === true;
}

async function goOf(pg: any) {
  let kids = await all("blocks/" + pg.id + "/children");
  for (const cl of kids.filter((b) => b.type === "column_list")) {
    const cols = await all("blocks/" + cl.id + "/children");
    for (const c of cols) kids = kids.concat(await all("blocks/" + c.id + "/children"));
  }
  const dbs = kids.filter((b) => b.type === "child_database"), imgs = kids.filter((b) => b.type === "image").map((b) => ({ id: b.id, url: b.image.type === "file" ? b.image.file.url : b.image.external.url }));
  const jdb = dbs.find((b) => /joiner/i.test(b.child_database.title)), sdb = dbs.find((b) => /status/i.test(b.child_database.title));
  if (!jdb) return null;
  const [jr, sr] = await Promise.all([all("databases/" + jdb.id + "/query", "POST"), sdb ? all("databases/" + sdb.id + "/query", "POST") : Promise.resolve([])]);
  const joiners = jr.map((r) => { const p = r.properties; return { id: r.id, name: title(r).trim(), claims: (p.Claims?.multi_select || []).map((x: any) => x.name), initial: p.Initial?.number || 0, ems: p["EMS/CUSTOMS"]?.number || 0, paid: p.Paid?.select?.name || "", shipping: p.Shipping?.select?.name || "" }; });
  const status = sr.map((r) => ({ id: r.id, info: title(r).trim().toLowerCase(), value: r.properties.Status?.select?.name || "" }));
  return { id: pg.id, title: title(pg).replace(/^[‘'"]?ENHYPEN[’'"]?\s*/i, "").trim() || title(pg), edited: pg.last_edited_time, created: pg.created_time, url: pg.public_url || "", images: imgs, status, statusDb: sdb?.id || null, joiners };
}

let cache: { at: number; gos: any[] } | null = null;
const pics = new Map<string, { url: string; buf: ArrayBuffer }>();
async function listGos(fresh = false) {
  if (!fresh && cache && Date.now() - cache.at < 60000) return cache.gos;
  const pages = (await all("search", "POST", { filter: { property: "object", value: "page" } })).filter((p) => p.parent?.type !== "database_id" && !p.archived && !p.in_trash);
  const gos = (await pool(pages, 3, goOf)).filter(Boolean);
  cache = { at: Date.now(), gos };
  return gos;
}
function linkOk(k: unknown) {
  const key = Deno.env.get("GO_LINK_KEY") || "";
  return key.length >= 16 && typeof k === "string" && k === key;
}
const pubGo = (g: any) => {
  const real = g.joiners.filter((j: any) => j.name && j.name !== ".");
  return {
    id: g.id, title: g.title, edited: g.edited, created: g.created, url: g.url, images: g.images.map((i: any) => i.id),
    status: g.status.map((s: any) => ({ info: s.info, value: s.value })),
    joiners: g.joiners.map((j: any) => { const open = !j.name || j.name === "."; const m = open ? null : j.name.match(/\(([A-Za-z])\)\s*$/); return { name: open ? "" : j.name.replace(/\s*\([A-Za-z]\)\s*$/, "").trim(), set: (m?.[1] || "").toUpperCase(), claims: j.claims, ...(open ? {} : { paid: j.paid === "yes", sent: j.shipping === "sent" }) }; }),
    paid: real.filter((j: any) => j.paid === "yes").length, count: real.length,
    shipped: real.filter((j: any) => j.shipping === "sent").length,
  };
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try {
    const b = await req.json().catch(() => ({}));
    if (b.a === "pub" || b.a === "pimg") {
      if (!linkOk(b.k)) return json({ error: "This link doesn't work" }, 403);
      const gos = await listGos();
      if (b.a === "pub") return json({ gos: gos.map(pubGo) });
      const im = gos.flatMap((g: any) => g.images).find((i: any) => i.id === b.id);
      if (!im) return json({ error: "Not found" }, 404);
      let hit = pics.get(im.id);
      const base = im.url.split("?")[0];
      if (!hit || hit.url !== base) {
        const r = await fetch(im.url);
        if (!r.ok) return json({ error: "Picture not available" }, 502);
        hit = { url: base, buf: await r.arrayBuffer() };
        pics.set(im.id, hit);
      }
      return new Response(hit.buf.slice(0), { headers: { ...CORS, "Content-Type": "application/octet-stream", "Cache-Control": "public, max-age=3000" } });
    }
    if (!(await isAdmin(req))) return json({ error: "Only the owner can do this" }, 403);
    if (b.a === "list") {
      const gos = await listGos(true);
      let opts: string[] = [];
      const sid = gos.find((g: any) => g.statusDb)?.statusDb;
      if (sid) { const d = await notion("databases/" + sid); opts = (d.properties?.Status?.select?.options || []).map((o: any) => o.name); }
      return json({ gos, statusOptions: opts, link: Deno.env.get("GO_LINK_KEY") || "" });
    }
    if (b.a === "img") {
      const blk = await notion("blocks/" + b.id);
      if (blk.type !== "image") return json({ error: "Not a picture" }, 400);
      const u = blk.image.type === "file" ? blk.image.file.url : blk.image.external.url;
      const r = await fetch(u);
      return new Response(await r.arrayBuffer(), { headers: { ...CORS, "Content-Type": "application/octet-stream", "Cache-Control": "private, max-age=3000" } });
    }
    if (b.a === "set") {
      if (!["Paid", "Status", "Shipping"].includes(b.prop) || typeof b.value !== "string" || !b.page) return json({ error: "Bad request" }, 400);
      await notion("pages/" + b.page, "PATCH", { properties: { [b.prop]: { select: b.value ? { name: b.value } : null } } });
      cache = null;
      return json({ ok: true });
    }
    return json({ error: "Unknown action" }, 400);
  } catch (e) {
    return json({ error: String((e as Error).message || e) }, 500);
  }
});
