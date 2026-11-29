export const dynamic = "force-dynamic";
const LG = []; const lg = (x) => LG.push(x); const Lw = async (x) => { lg(x); return x; }; const Rw = async (x) => { lg("R:" + x); throw new Error(x); };
async function x(c) { await Lw("a0"); try { try { if (c) return "r0"; } finally { lg("A"); } await Lw("p"); } finally { if (c) throw new Error("t3"); } return "done"; }
async function d() { LG.length = 0; let r; try { r = "ret:" + await x(1); } catch (e) { r = "rej:" + e.message; } return JSON.stringify([...LG, r]); }
export async function GET() { let r; try { r = await d(); } catch (e) { r = "THREW " + (e && e.message); }
  return new Response("RES " + r, { status: 500, headers: { "content-type": "text/plain" } }); }
