import { getInput } from "../Utils.js";

/*
    This is super brute forced, we defined all the actions and just went through pressing one button and storing the state
    then pressing a second button from the states from teh first buttons
    then pressing a third button from the states of the third button.

    a better implementation would be to store actions / states we haven't seen before for example the first button presses
    gives us the answer from display 0 button press and the result so if we ever see another display = 0 button press we return the result
    without doing the action.
*/

const append = (display, value) => {
  if (display === 0) return value;
  return Number(`${display}${value}`);
};

const multiply = (display, value) => {
  return display * value;
};

const divide = (display, value) => {
  if (value === 0) return 0; // Not sure if we ever have a divide by zero case but we handle it
  return Math.floor(display / value);
};

const replace = (display, value1, value2) => {
  return Number(display.toString().replaceAll(`${value1}`, `${value2}`));
};

const octal = (display) => {
  return Number(display.toString(8));
};

const back = (display) => {
  let sDisplay = display.toString();
  if (sDisplay.length === 1) return 0;
  return Number(sDisplay.slice(0, sDisplay.length - 1));
};

const extractButtonNumbers = (button) => {
  const numRegex = /\d+/g;
  return button.match(numRegex).map((n) => Number(n));
};

const applyButton = (display, button) => {
  const appendRegex = /\[\d+\]/;
  const multiplyRegex = /\[\*[0-9]\]/;
  const divideRegex = /\[\/[0-9]\]/;
  const replaceRegex = /\[[0-9]\-\>[0-9]\]/;
  const octalRegex = /\[oct\]/;
  const backRegex = /\[bksp\]/;
  let value = 0;
  switch (true) {
    case appendRegex.test(button):
      value = extractButtonNumbers(button)[0];
      return append(display, value);
    case multiplyRegex.test(button):
      value = extractButtonNumbers(button)[0];
      return multiply(display, value);
    case divideRegex.test(button):
      value = extractButtonNumbers(button)[0];
      return divide(display, value);
    case replaceRegex.test(button):
      value = extractButtonNumbers(button);
      return replace(display, value[0], value[1]);
    case octalRegex.test(button):
      return octal(display, button);
    case backRegex.test(button):
      return back(display, button);
    default:
      `${button} did not match a regex`;
      return -1;
  }
};

const getSumOfDisplayedNumbers = (buttons) => {
  const actionMap = {}; // stores previous actions so we don't have to do it again

  // applying a single button
  let display = 0;
  for (const button of buttons) {
    actionMap[button] = applyButton(display, button);
    display = 0;
  }

  // applying two buttons
  for (const state of Object.entries(actionMap)) {
    for (const button of buttons) {
      actionMap[`${state[0]}${button}`] = applyButton(state[1], button);
    }
  }

  // applying three buttons
  for (const state of Object.entries(actionMap)) {
    for (const button of buttons) {
      actionMap[`${state[0]}${button}`] = applyButton(state[1], button);
    }
  }

  console.log(actionMap);

  const uniqueEntries = new Set(Object.values(actionMap).sort((a, b) => b - a));
  console.log(uniqueEntries);

  let sum = 0;
  for (const entry of uniqueEntries) {
    sum += entry;
  }
  return sum;
};

const buttons = getInput("data.txt")[0].split(/ /g);
const answer = getSumOfDisplayedNumbers(buttons);
console.log(answer);
