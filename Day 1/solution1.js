import { getInput } from "../Utils.js";

const getMostCommon = (list) => {
  const counters = {};

  for (const num of list) {
    counters[num] = counters[num] + 1 || 1;
  }

  const top3 = Object.entries(counters)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([id, _count]) => Number(id));
  return top3[0] * top3[1] * top3[2];
};

const data = getInput("./data.txt").map((s) => Number(s));
const answer = getMostCommon(data);
console.log(answer);
