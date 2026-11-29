export const dynamic = "force-dynamic";
import { GET as probe } from "../../../probe/f68/route.js";
import { EXPECTED } from "../../../expected.js";
export async function GET() {
  const got = await (await probe()).text();
  const e = EXPECTED["f68"];
  return Response.json({ form: "f68", bug: e.bug, got, expected: e.node, same: got === e.node });
}
