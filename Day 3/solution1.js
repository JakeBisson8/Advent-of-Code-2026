import { getInput } from "../Utils.js";

/*
    ** we are counting squares NOT rectangles here

    iterate through the grid, when a tree '#' is found, continue the search to the right to find the next tree '#'
    when a tree is found we can search for the other two trees directly below our found points at the same distance between the original points
    we do this for every tree found in the grid.

    we can ignore iterating the final row as there are no squares possible for that row as the top of the square, need to watch out for lengths / distances
    that fall outside the range of the height of the grid
*/

const countSquares = (trees) => {
  let count = 0;
  for (let i = 0; i < trees.length - 1; i++) {
    for (let j = 0; j < trees[i].length; j++) {
      if (trees[i][j] === "#") {
        for (let k = j + 1; k < trees[i].length; k++) {
          if (trees[i][k] === "#") {
            const length = k - j;
            if (
              i + length < trees.length &&
              trees[i + length][j] === "#" &&
              trees[i + length][k] === "#"
            ) {
              count++;
            }
          }
        }
      }
    }
  }

  return count;
};

const trees = getInput("./sample.txt").map((l) => l.split(""));
const answer = countSquares(trees);
console.log(answer);
