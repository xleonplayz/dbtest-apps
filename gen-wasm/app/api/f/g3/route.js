export const dynamic = "force-dynamic";
import { GET as probe_g3 } from "../../../probe/g3/route.js";
import { EXPECTED } from "../../../expected.js";
export async function GET() {
  const got = await (await probe_g3()).text();
  const e = EXPECTED["g3"];
  return Response.json({ form: "g3", bug: e.bug, got, expected: e.node, same: got === e.node });
}
