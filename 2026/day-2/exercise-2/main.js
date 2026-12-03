import { getIndexDiff } from "../exercise-1/main.js";
import { input } from "../input.js";

const waypoints = "roygbv";

const sampleInput = "roygbvroygbvroygbv";

const inputToUse = input;

const dedupedString = [...new Set(inputToUse)].join("");

console.log(dedupedString);

const frequency = inputToUse.split("").reduce((accum, curr) => {
  accum[curr] = (accum[curr] || 0) + 1;
  return accum;
}, {});

const reorderString = (stringToReorder) => {
  let stringCopy = stringToReorder;
  const originalStartingLetter = "r";
  let finalString = "";

  let totalJumpDistance = 0;

  while (stringCopy.length) {
    let currLetter = "";
    let currDistance = 0;

    for (let i = 0; i < stringCopy.length; i++) {
      // console.log(
      //   `(${finalString.length === 0 ? originalStartingLetter : finalString[finalString.length - 1]} ; ${stringCopy[i]}) | Distance: ${getIndexDiff(finalString.length === 0 ? originalStartingLetter : finalString[finalString.length - 1], stringCopy[i])}`,
      // );
      if (
        getIndexDiff(
          finalString.length === 0
            ? originalStartingLetter
            : finalString[finalString.length - 1],
          stringCopy[i],
        ) > currDistance
      ) {
        currDistance = getIndexDiff(
          finalString.length === 0
            ? originalStartingLetter
            : finalString[finalString.length - 1],
          stringCopy[i],
        );
        currLetter = stringCopy[i];
      }
    }

    // console.log(`Current Letter: ${currLetter}`);
    finalString += currLetter;
    totalJumpDistance += currDistance;

    const index = stringCopy.indexOf(currLetter);
    stringCopy =
      stringCopy.slice(0, index) +
      stringCopy.slice(index + 1, stringCopy.length);
  }

  console.log(`Final string: ${finalString}`);
  // console.log(`Total jump distance: ${totalJumpDistance}`);

  return totalJumpDistance;
};

console.log(frequency);
const distanceBetweenSteps = reorderString(dedupedString);
const totalDistanceBetweenSameSteps = Object.values(frequency).reduce(
  (accum, curr) => {
    return (accum += (curr - 1) * waypoints.length);
  },
  0,
);

console.log(`Total distance between different steps: ${distanceBetweenSteps}`);
console.log(
  `Total distance between same steps: ${totalDistanceBetweenSameSteps}`,
);
console.log(`Total: ${distanceBetweenSteps + totalDistanceBetweenSameSteps}`);
