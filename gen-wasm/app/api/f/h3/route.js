export const dynamic = "force-dynamic";
import { GET as probe_h3 } from "../../../probe/h3/route.js";
import { EXPECTED } from "../../../expected.js";
export async function GET() {
  const got = await (await probe_h3()).text();
  const e = EXPECTED["h3"];
  return Response.json({ form: "h3", bug: e.bug, got, expected: e.node, same: got === e.node });
}
