// What Node prints for each probe (lane-carrier-finally/scratch/t3/node.txt, Node v22), the probe source is in app/probe/<form>/route.js verbatim.
export const EXPECTED = {
  "e6": {
    "bug": "B203 A",
    "node": "RES [\"a0\",\"i\",\"f14\",\"g15\",\"end\",\"ret:done\"]"
  },
  "f68": {
    "bug": "B203 B",
    "node": "RES [\"a1\",\"a3\",\"post4\",\"end\",\"ret:done\"]"
  },
  "g1": {
    "bug": "B204 sync",
    "node": "RES [0,2,5,5]"
  },
  "g3": {
    "bug": "B204 async",
    "node": "RES [10,20,30]"
  },
  "s1": {
    "bug": "B206 sync",
    "node": "RES [\"A\",\"rej:t3\"]"
  },
  "s2": {
    "bug": "B206 async",
    "node": "RES [\"a0\",\"A\",\"rej:t3\"]"
  },
  "h1": {
    "bug": "B207",
    "node": "RES [10]"
  },
  "h2": {
    "bug": "B207",
    "node": "RES [1]"
  },
  "h3": {
    "bug": "B207",
    "node": "RES [5]"
  },
  "h4": {
    "bug": "B207",
    "node": "RES [6]"
  },
  "n7": {
    "bug": "B210",
    "node": "RES [\"next:\\\"block\\\"\",\"next:\\\"inner,block\\\"\",\"next:undefined!\",\"x\"]"
  },
  "o2": {
    "bug": "B210",
    "node": "RES [\"next:\\\"block\\\"\",\"next:\\\"inner,block\\\"\",\"next:undefined!\",\"x\"]"
  }
};
