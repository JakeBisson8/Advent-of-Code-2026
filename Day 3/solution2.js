import { getInput } from "../Utils.js";

/*
    For this case our square can have a rotation on the grid.

    to acompany for the rotation we would need to find a tree '#' and then consider ANY other tree '#' to the right of the tree found
    regardless of the row it is found on.

    The rotation of the tree is identified by subtracting the second location from the first which gives us the vector between the two points.
    we then apply that vector to our two points to find the next two points. if the vector is (1,3) we would apply it by adding 3 to their height and then subtracting 1 from their width.

    if we find trees at those new locations then we have found a rotated square
*/

const countSquares = (trees) => {
  let count = 0;
  for (let i = 0; i < trees.length - 1; i++) {
    for (let j = 0; j < trees[i].length; j++) {
      if (trees[i][j] === "#") {
        for (let y = i; y < trees.length; y++) {
          for (let x = j + 1; x < trees[y].length; x++) {
            if (trees[y][x] === "#") {
              let v = [y - i, x - j];
              if (
                i + v[1] < trees.length &&
                y + v[1] < trees.length &&
                j - v[0] < trees[0].length &&
                x - v[0] < trees[0].length &&
                trees[i + v[1]][j - v[0]] === "#" &&
                trees[y + v[1]][x - v[0]] === "#"
              ) {
                count++;
              }
            }
          }
        }
      }
    }
  }
  return count;
};

const trees = getInput("data.txt").map((l) => l.split(""));
const answer = countSquares(trees);
console.log(answer);
