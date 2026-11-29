export const dynamic = "force-dynamic";
import { GET as probe_h1 } from "../../../probe/h1/route.js";
import { EXPECTED } from "../../../expected.js";
export async function GET() {
  const got = await (await probe_h1()).text();
  const e = EXPECTED["h1"];
  return Response.json({ form: "h1", bug: e.bug, got, expected: e.node, same: got === e.node });
}
