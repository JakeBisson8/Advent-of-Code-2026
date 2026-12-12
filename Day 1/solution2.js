import { getInput } from "../Utils.js";

const getLeastCommon = (list) => {
  const counters = {};

  for (const num of list) {
    counters[num] = counters[num] + 1 || 1;
  }

  const bottom3 = Object.entries(counters)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .map(([id, _count]) => Number(id));
  return bottom3[0] * bottom3[1] * bottom3[2];
};

const data = getInput("./data.txt").map((s) => Number(s));
const answer = getLeastCommon(data);
console.log(answer);
