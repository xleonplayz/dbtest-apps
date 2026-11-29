export const dynamic = "force-dynamic";
import { GET as probe_h2 } from "../../../probe/h2/route.js";
import { EXPECTED } from "../../../expected.js";
export async function GET() {
  const got = await (await probe_h2()).text();
  const e = EXPECTED["h2"];
  return Response.json({ form: "h2", bug: e.bug, got, expected: e.node, same: got === e.node });
}
