import { getInput } from "../Utils.js";

/*
    In order to re-arrange the program into the longest distance we use 2 rules
        - The furthest distance from a WP is the WP itself so use up all occurences of itself
        - THe second furthest distance is the WP directly behind it so we transition to next occuring WP behind the current one and repeat.

    step 1: get a count of the times the program will visit a waypoint

    step 2: technically the guarenteed pattern for largest jump between each of them would be rvbgyo, so just sort the list of counts into this order then we know for each duplicate it is jump 6 and then we just calculate the jump between the colors if it is present kind of deal.
*/

const getWaypointOccurences = (waypoints) => {
  const occurences = {};
  for (const wp of waypoints) {
    occurences[wp] = occurences[wp] + 1 || 1;
  }
  return occurences;
};

const getLongestDistance = (program) => {
  const waypoints = program.split("");
  const waypointOccurences = getWaypointOccurences(waypoints);
  const sequence = ["r", "v", "b", "g", "y", "o"];

  let distance = 0;
  let previousIndex = 0;
  for (let i = 0; i < sequence.length; i++) {
    const wp = sequence[i];
    const previousWP = sequence[previousIndex];
    // only process WP that occurs in the program
    if (waypointOccurences[wp] > 0) {
      // step 1: transition from previous wp to next wp. We know that the previous index will always be less than the current index
      distance += i === previousIndex ? 6 : previousIndex + sequence.length - i;

      // step 2: add distance for the current WP looping itself (need one less of occurence as one would be used in step 1)
      distance += sequence.length * (waypointOccurences[wp] - 1);

      previousIndex = i;
    }
  }

  return distance;
};

const program = getInput("./data.txt")[0];
const answer = getLongestDistance(program);
console.log(answer);
