export const dynamic = "force-dynamic";
const q = async () => 5; const f = (v) => v * 2;
async function col(g) { const out = []; for await (const v of g) out.push(v); return JSON.stringify(out); }
async function* a() { const t = await q() + 1; yield t; }
async function d() { return col(a()); }
export async function GET() { let r; try { r = await d(); } catch (e) { r = "THREW " + (e && e.message); }
  return new Response("RES " + r, { status: 500, headers: { "content-type": "text/plain" } }); }
