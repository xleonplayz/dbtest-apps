export const dynamic = "force-dynamic";
import { GET as probe_h4 } from "../../../probe/h4/route.js";
import { EXPECTED } from "../../../expected.js";
export async function GET() {
  const got = await (await probe_h4()).text();
  const e = EXPECTED["h4"];
  return Response.json({ form: "h4", bug: e.bug, got, expected: e.node, same: got === e.node });
}
