export const dynamic = "force-dynamic";
const src = () => { const q = [1, 2, 3, 0]; return async () => q.shift(); };
async function col(g) { const out = []; for await (const v of g) out.push(v); return JSON.stringify(out); }
var __awaiter = function (thisArg, _arguments, P, generator) { function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); } return new (P || (P = Promise))(function (resolve, reject) { function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } } function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } } function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); } step((generator = generator.apply(thisArg, _arguments || [])).next()); }); };
function t2() { return __awaiter(this, void 0, void 0, function* () { try { yield Promise.reject(new Error("x")); return "no"; } catch (e) { const r = yield Promise.resolve("c:" + e.message); return r; } }); }
async function d() { return JSON.stringify(await t2()); }
export async function GET() { let r; try { r = await d(); } catch (e) { r = "THREW " + (e && e.message); }
  return new Response("RES " + r, { status: 500, headers: { "content-type": "text/plain" } }); }
