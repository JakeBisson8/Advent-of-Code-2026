import { getInput } from "../Utils.js";

/*
    This part is the exact same thing as part one except we treat the entire input as a single barcode
    so just update the code a bit to assume we are passed one barcode intead of a set of barcodes and 
    apply the same logic to the single barcode
*/

const getUniqueKnownInstructionCount = (barcode) => {
  const uniqueKnownInstructions = new Set(barcode);
  uniqueKnownInstructions.delete("?");
  return uniqueKnownInstructions.size;
};

const compareInstructionsToBarcode = (instructions, barcode) => {
  for (let i = 0, j = 0; i < barcode.length; i++, j = i % instructions.length) {
    // If the instruction is known and they don't match we fail this instruction set length
    if (
      barcode[i] !== "?" &&
      instructions[j] !== "?" &&
      barcode[i] !== instructions[j]
    ) {
      return false;
    }

    // if our barcode instruction is known, but the instruction set is not known, we set the instruction set character to teh known character and repeat the test
    if (barcode[i] !== "?" && instructions[j] === "?") {
      instructions[j] = barcode[i];
      i = 0;
      j = 0;
    }
  }
  return true;
};

const getMinimumInstructionCount = (barcode) => {
  let minInstructions = getUniqueKnownInstructionCount(barcode);
  while (minInstructions <= barcode.length) {
    const instructions = barcode.slice(0, minInstructions);
    if (compareInstructionsToBarcode(instructions, barcode)) {
      break;
    }
    minInstructions++;
  }

  return minInstructions;
};

const barcode = getInput("data.txt").join("").split("");
const answer = getMinimumInstructionCount(barcode);
console.log(answer);
