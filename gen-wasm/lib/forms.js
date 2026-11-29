// The probes (verbatim under lib/probe, lane-carrier-finally/scratch/t3) and what Node prints for each.
import { GET as p_e6 } from "./probe/e6.js";
import { GET as p_f68 } from "./probe/f68.js";
import { GET as p_g1 } from "./probe/g1.js";
import { GET as p_g3 } from "./probe/g3.js";
import { GET as p_h1 } from "./probe/h1.js";
import { GET as p_h2 } from "./probe/h2.js";
import { GET as p_h3 } from "./probe/h3.js";
import { GET as p_h4 } from "./probe/h4.js";
import { GET as p_n7 } from "./probe/n7.js";
import { GET as p_o2 } from "./probe/o2.js";
import { GET as p_s1 } from "./probe/s1.js";
import { GET as p_s2 } from "./probe/s2.js";
import { EXPECTED } from "./expected.js";
export const PROBES = {e6: p_e6, f68: p_f68, g1: p_g1, g3: p_g3, h1: p_h1, h2: p_h2, h3: p_h3, h4: p_h4, n7: p_n7, o2: p_o2, s1: p_s1, s2: p_s2};
export async function runForm(form) {
  const probe = PROBES[form]; if (!probe) return null;
  let got; try { got = await (await probe()).text(); } catch (e) { got = "THREW " + (e && e.message); }
  const e = EXPECTED[form];
  return { form, bug: e.bug, got, expected: e.node, same: got === e.node };
}
