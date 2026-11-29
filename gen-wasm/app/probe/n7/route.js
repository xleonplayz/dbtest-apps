export const dynamic = "force-dynamic";
const LG = []; const lg = (x) => { LG.push(x); return x; };
const run = (gen, steps, ...a) => { LG.length = 0; const it = gen(...a); const out = []; for (const [k, v] of steps) { try { const r = it[k](v); out.push(k + ":" + JSON.stringify(r.value) + (r.done ? "!" : "")); } catch (e) { out.push(k + ":THREW " + e); } } return JSON.stringify([...out, ...LG]); };
function* g() { var v = "outer"; let fns = []; v = "inner"; fns.push(() => v); if (lg("x")) { const v = "block"; fns.push(() => v); yield v; } yield fns.map((f) => f()).join(","); }
async function d() { return run(g, [["next"], ["next"], ["next"]]); }
export async function GET() { let r; try { r = await d(); } catch (e) { r = "THREW " + (e && e.message); }
  return new Response("RES " + r, { status: 500, headers: { "content-type": "text/plain" } }); }
