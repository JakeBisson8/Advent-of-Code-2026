import { getInput } from "../Utils.js";

const generateDistanceMap = (waypointSequence) => {
  const distanceMap = {};
  const waypoints = waypointSequence.split("");
  waypoints.forEach((wp1, i) => {
    const distances = {};
    waypoints.forEach((wp2, j) => {
      if (i === j) {
        distances[wp2] = waypoints.length;
      } else {
        distances[wp2] = i > j ? waypointSequence.length - i + j : j - i;
      }
    });
    distanceMap[wp1] = distances;
  });

  return distanceMap;
};

export const getDistance = (program, startingWP) => {
  const distanceMap = generateDistanceMap("roygbv");
  const waypoints = program.split("");

  let currentWP = startingWP;
  let distance = 0;
  for (const nextWP of waypoints) {
    distance += distanceMap[currentWP][nextWP];
    currentWP = nextWP;
  }

  return distance;
};

const program = getInput("./data.txt")[0];
const answer = getDistance(program, "r");
console.log(answer);
