export const dynamic = "force-dynamic";
const LG = []; const lg = (x) => { LG.push(x); return x; };
const run = (gen, steps, ...a) => { LG.length = 0; const it = gen(...a); const out = []; for (const [k, v] of steps) { try { const r = it[k](v); out.push(k + ":" + JSON.stringify(r.value) + (r.done ? "!" : "")); } catch (e) { out.push(k + ":THREW " + e); } } return JSON.stringify([...out, ...LG]); };
const arun = async (gen, steps, ...a) => { LG.length = 0; const it = gen(...a); const out = []; for (const [k, v] of steps) { try { const r = await it[k](v); out.push(k + ":" + JSON.stringify(r.value) + (r.done ? "!" : "")); } catch (e) { out.push(k + ":THREW " + e); } } return JSON.stringify([...out, ...LG]); };
const S = [["next"], ["next", 1], ["next", 2], ["next", 3], ["next"]];
const T = (n) => [...Array(n).fill(["next", 1]), ["throw", "x"], ["next", 7], ["next"]];
const Rr = (n) => [...Array(n).fill(["next", 1]), ["return", 9], ["next"], ["next"]];
function* g() { try { const a = yield 1; lg("a" + a); if (a === 3) return "r" + a; yield 2; } catch (e) { lg("c:" + e); const b = yield "c"; lg("b" + b); } finally { lg("f"); } return "end"; }
async function d() { return [run(g, S), run(g, T(1)), run(g, T(2)), run(g, Rr(1)), run(g, [["next"], ["throw", "x"], ["return", 5], ["next"]]), run(g, [["next"], ["next", 3], ["next"]])].join(" | "); }
export async function GET() { let r; try { r = await d(); } catch (e) { r = "THREW " + (e && e.message); }
  return new Response("RES " + r, { status: 500, headers: { "content-type": "text/plain" } }); }
