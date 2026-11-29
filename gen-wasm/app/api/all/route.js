export const dynamic = "force-dynamic";
import { PROBES, runForm } from "../../../lib/forms.js";
export async function GET() {
  const forms = [];
  for (const form of Object.keys(PROBES)) forms.push(await runForm(form));
  return Response.json({ app: "dbtest-gen-wasm", same: forms.every((f) => f.same), forms });
}
