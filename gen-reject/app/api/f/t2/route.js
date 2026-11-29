export const dynamic = "force-dynamic";
import { GET as probe_t2 } from "../../../probe/t2/route.js";
import { EXPECTED } from "../../../expected.js";
export async function GET() {
  const got = await (await probe_t2()).text();
  const e = EXPECTED["t2"];
  return Response.json({ form: "t2", bug: e.bug, got, expected: e.node, same: got === e.node });
}
