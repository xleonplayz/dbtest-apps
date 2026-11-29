export const dynamic = "force-dynamic";
import { GET as probe_n1 } from "../../../probe/n1/route.js";
import { EXPECTED } from "../../../expected.js";
export async function GET() {
  const got = await (await probe_n1()).text();
  const e = EXPECTED["n1"];
  return Response.json({ form: "n1", bug: e.bug, got, expected: e.node, same: got === e.node });
}
