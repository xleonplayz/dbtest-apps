export const dynamic = "force-dynamic";
import { runForm } from "../../../../lib/forms.js";
export async function GET(_req, { params }) {
  const r = await runForm(params.form);
  return r ? Response.json(r) : Response.json({ error: "no such form" }, { status: 404 });
}
