export const dynamic = "force-dynamic";
import { GET as p_e6 } from "../../probe/e6/route.js";
import { GET as p_f68 } from "../../probe/f68/route.js";
import { GET as p_g1 } from "../../probe/g1/route.js";
import { GET as p_g3 } from "../../probe/g3/route.js";
import { GET as p_s1 } from "../../probe/s1/route.js";
import { GET as p_s2 } from "../../probe/s2/route.js";
import { GET as p_h1 } from "../../probe/h1/route.js";
import { GET as p_h2 } from "../../probe/h2/route.js";
import { GET as p_h3 } from "../../probe/h3/route.js";
import { GET as p_h4 } from "../../probe/h4/route.js";
import { GET as p_n7 } from "../../probe/n7/route.js";
import { GET as p_o2 } from "../../probe/o2/route.js";
import { EXPECTED } from "../../expected.js";
const FORMS = [["e6", p_e6], ["f68", p_f68], ["g1", p_g1], ["g3", p_g3], ["s1", p_s1], ["s2", p_s2], ["h1", p_h1], ["h2", p_h2], ["h3", p_h3], ["h4", p_h4], ["n7", p_n7], ["o2", p_o2]];
export async function GET() {
  const forms = [];
  for (const [form, probe] of FORMS) {
    let got; try { got = await (await probe()).text(); } catch (e) { got = "THREW " + (e && e.message); }
    const e = EXPECTED[form];
    forms.push({ form, bug: e.bug, got, expected: e.node, same: got === e.node });
  }
  return Response.json({ app: "dbtest-gen-wasm", same: forms.every((f) => f.same), forms });
}
