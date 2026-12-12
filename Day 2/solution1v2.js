import { getInput } from "../Utils.js";

/*
    This may have less code, however it would be less efficient because we are calling indexOf for every wayponit in the program
    rather than having that information pre-loaded in a distance map.

    generateing the distance map is o(m^2) where m is the length of the sequence (very small)

    without generating distance map the speed is o(k * m * m) or o (k *m^2) where k is the length of the program

    another option for a third solution would be a dynamic programming problem where we generate our distance map
    when we process teh sequence, if its a path we have seen before between two waypoints we take the stored distance
    otehrwise we calculate the distance btween the two points and then store it. this would be a pretty solid approach
*/

export const getDistance = (sequence, program, startingWP) => {
  const aSequence = sequence.split("");
  const waypoints = program.split("");

  let currentWP = startingWP;
  let distance = 0;
  for (const nextWP of waypoints) {
    const currentIndex = aSequence.indexOf(currentWP);
    const nextIndex = aSequence.indexOf(nextWP);
    if (currentIndex === nextIndex) {
      distance += aSequence.length;
    } else {
      distance +=
        currentIndex > nextIndex
          ? aSequence.length - currentIndex + nextIndex
          : nextIndex - currentIndex;
    }
    currentWP = nextWP;
  }

  return distance;
};

const program = getInput("./data.txt")[0];
const answer = getDistance("roygbv", program, "r");
console.log(answer);
