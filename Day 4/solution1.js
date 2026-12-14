import { getInput } from "../Utils.js";

/*
    The goal is to find the smallest set of repeating instructions that 
    are capable of matching up the known characters in the bar code. THe unknowns can technically be anything.

    We know that for any barcode that the minimum number of instructions is at least the amount of unique known characters in the barcode.

    starting out with that minimum we repeat the first x charcters within the barcode and validate if they line up with the known ones. We hit the following cases:

    barcode[i] = '?' we ignore and continue we don't care what it is 
    instructions[i] = '?' && barcode[i] != '?' then the instruction has to be the same value as the barcode and we redo our checks with this new info
    instructions[i] = barcode[i] then we continue checks this is valid
    instructions[i] != barcode[i] we fail and mvoe to the next mininstruction count.

    e.g. ??bg?v?? we know has at least 3 instructions so we take the first 3 charcters ??b and repeat them until we reach the barcode size:

    ??b??b??

    now we compare that pattern to the original barcode

    ??b??b??
    ??bg?v??

    where we hit the case of '?' === 'g' we set our instruction set to g?b

    g?bg?bg?b
    ??bg?v??

    now at this point we hit b !== v so we invaliate and move to the next instruction set
    ??bg??bg
    ??bg?b??

    here we see that ? = b so we update our instruction to ?bbg and repeat
    ?bbg?bbg
    ??bg?b?? 

    at this point all of our known characters line up and all the '?' line up so we know the instruction set is 4 length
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

const getMinimumInstructionCount = (barcodes) => {
  let count = 0;

  for (const barcode of barcodes) {
    let minInstructions = getUniqueKnownInstructionCount(barcode);
    if (minInstructions > 1) {
      while (minInstructions <= barcode.length) {
        const instructions = barcode.slice(0, minInstructions);
        if (compareInstructionsToBarcode(instructions, barcode)) {
          break;
        }
        minInstructions++;
      }

      count += minInstructions;
    } else {
      count++;
    }
  }

  return count;
};

const barcodes = getInput("data.txt").map((l) => l.split(""));
const answer = getMinimumInstructionCount(barcodes);
console.log(answer);
