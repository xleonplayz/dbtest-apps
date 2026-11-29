export const dynamic = "force-dynamic";
import { GET as p_t2 } from "../../probe/t2/route.js";
import { GET as p_n1 } from "../../probe/n1/route.js";
import { EXPECTED } from "../../expected.js";
const FORMS = [["t2", p_t2], ["n1", p_n1]];
export async function GET() {
  const forms = [];
  for (const [form, probe] of FORMS) {
    let got; try { got = await (await probe()).text(); } catch (e) { got = "THREW " + (e && e.message); }
    const e = EXPECTED[form];
    forms.push({ form, bug: e.bug, got, expected: e.node, same: got === e.node });
  }
  return Response.json({ app: "dbtest-gen-reject", same: forms.every((f) => f.same), forms });
}
