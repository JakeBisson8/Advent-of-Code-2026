import { getInput } from "../Utils.js";

/*
    So we know the sequence is guarenteed and repeats to infinity. Sounds an aweful like a cyclic array to me.

    The idea for this solution is we start at the start of our cyclic array at way point 'r'. We then take the next waypoint in the program and advance our pointer from 'r' through our cyclic array until we reach teh element containing the next waypoint. As we traverse, we increase the distance by 1.

    This method takes O(m * n) time where m is the length of the program an n is the length of the sequence. I believe this would be the most efficient approach of the 3 solutions

*/

export const getDistance = (program) => {
  const sequence = ["r", "o", "y", "g", "b", "v"];
  const waypoints = program.split("");
  let distance = 0;

  let currentIndex = 0;
  for (const wp of waypoints) {
    let i = currentIndex;
    do {
      distance++;
      i = (i + 1) % sequence.length;
    } while (sequence[i] !== wp);
    currentIndex = i;
  }

  return distance;
};

const program = getInput("./data.txt")[0];
const answer = getDistance(program);
console.log(answer);
