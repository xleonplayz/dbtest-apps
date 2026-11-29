export const dynamic = "force-dynamic";
import { GET as probe_e6 } from "../../../probe/e6/route.js";
import { EXPECTED } from "../../../expected.js";
export async function GET() {
  const got = await (await probe_e6()).text();
  const e = EXPECTED["e6"];
  return Response.json({ form: "e6", bug: e.bug, got, expected: e.node, same: got === e.node });
}
