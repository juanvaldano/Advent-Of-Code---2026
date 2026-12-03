import { input } from "../input.js";

const revisitedInput = "r" + input;

const waypoints = "roygbv";

export const getIndexDiff = (first, second) => {
  const a = waypoints.indexOf(first);
  const b = waypoints.indexOf(second);

  return a === b
    ? waypoints.length
    : a < b
      ? b - a
      : waypoints.length - Math.abs(a - b);
};

let total = 0;

for (let i = 0; i < revisitedInput.length - 1; i++) {
  total += getIndexDiff(revisitedInput[i], revisitedInput[i + 1]);
}

console.log(total);
