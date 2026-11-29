export const dynamic = "force-dynamic";
import { GET as probe_s2 } from "../../../probe/s2/route.js";
import { EXPECTED } from "../../../expected.js";
export async function GET() {
  const got = await (await probe_s2()).text();
  const e = EXPECTED["s2"];
  return Response.json({ form: "s2", bug: e.bug, got, expected: e.node, same: got === e.node });
}
