// What Node prints for each probe (lane-carrier-finally/scratch/t3/node.txt, Node v22), the probe source is in app/probe/<form>/route.js verbatim.
export const EXPECTED = {
  "t2": {
    "bug": "B197 tslib",
    "node": "RES \"c:x\""
  },
  "n1": {
    "bug": "B209",
    "node": "RES [\"next:1\",\"next:2\",\"next:\\\"end\\\"!\",\"next:undefined!\",\"next:undefined!\",\"a1\",\"f\"] | [\"next:1\",\"throw:\\\"c\\\"\",\"next:\\\"end\\\"!\",\"next:undefined!\",\"c:x\",\"b7\",\"f\"] | [\"next:1\",\"next:2\",\"throw:\\\"c\\\"\",\"next:\\\"end\\\"!\",\"next:undefined!\",\"a1\",\"c:x\",\"b7\",\"f\"] | [\"next:1\",\"return:9!\",\"next:undefined!\",\"next:undefined!\",\"f\"] | [\"next:1\",\"throw:\\\"c\\\"\",\"return:5!\",\"next:undefined!\",\"c:x\",\"f\"] | [\"next:1\",\"next:\\\"r3\\\"!\",\"next:undefined!\",\"a3\",\"f\"]"
  }
};
