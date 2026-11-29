export const dynamic = "force-dynamic";
import { GET as probe } from "../../../probe/g1/route.js";
import { EXPECTED } from "../../../expected.js";
export async function GET() {
  const got = await (await probe()).text();
  const e = EXPECTED["g1"];
  return Response.json({ form: "g1", bug: e.bug, got, expected: e.node, same: got === e.node });
}
