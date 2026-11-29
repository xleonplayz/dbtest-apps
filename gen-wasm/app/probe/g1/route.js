export const dynamic = "force-dynamic";
const src = () => { const q = [1, 2, 3, 0]; return async () => q.shift(); };
async function col(g) { const out = []; for await (const v of g) out.push(v); return JSON.stringify(out); }
const drive = (g) => { const it = g(); return JSON.stringify([it.next(), it.next(2), it.next(3), it.next(0)].map((x) => x.value)); };
function* v1() { let b, n = 0; while ((b = yield n)) { n += b; } return n; }
async function d() { return drive(v1); }
export async function GET() { let r; try { r = await d(); } catch (e) { r = "THREW " + (e && e.message); }
  return new Response("RES " + r, { status: 500, headers: { "content-type": "text/plain" } }); }
