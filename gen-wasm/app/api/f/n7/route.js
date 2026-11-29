export const dynamic = "force-dynamic";
import { GET as probe_n7 } from "../../../probe/n7/route.js";
import { EXPECTED } from "../../../expected.js";
export async function GET() {
  const got = await (await probe_n7()).text();
  const e = EXPECTED["n7"];
  return Response.json({ form: "n7", bug: e.bug, got, expected: e.node, same: got === e.node });
}
