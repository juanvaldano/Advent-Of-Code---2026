import { ids } from "../input.js";

const REQUIRED_AMOUNT_OF_IDS = 3;

const frequency = ids.reduce((accum, curr) => {
  accum[curr] = (accum[curr] || 0) + 1;
  return accum;
}, {});

const orderedByLeastFrequent = Object.entries(frequency)
  .sort((a, b) => a[1] - b[1])
  .slice(0, REQUIRED_AMOUNT_OF_IDS);

const result = orderedByLeastFrequent.reduce((accum, curr) => {
  return Number(curr[0]) * accum;
}, 1);

console.log(result);
