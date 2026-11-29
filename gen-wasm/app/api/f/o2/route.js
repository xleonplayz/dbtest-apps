export const dynamic = "force-dynamic";
import { GET as probe_o2 } from "../../../probe/o2/route.js";
import { EXPECTED } from "../../../expected.js";
export async function GET() {
  const got = await (await probe_o2()).text();
  const e = EXPECTED["o2"];
  return Response.json({ form: "o2", bug: e.bug, got, expected: e.node, same: got === e.node });
}
