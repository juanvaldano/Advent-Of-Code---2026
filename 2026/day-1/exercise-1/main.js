import { ids } from "../input.js";

const REQUIRED_AMOUNT_OF_IDS = 3;

const frequency = ids.reduce((accum, curr) => {
  accum[curr] = (accum[curr] || 0) + 1;
  return accum;
}, {});

const orderedByMostFrequent = Object.entries(frequency)
  .sort((a, b) => b[1] - a[1])
  .slice(0, REQUIRED_AMOUNT_OF_IDS);

const result = orderedByMostFrequent.reduce((accum, curr) => {
  return Number(curr[0]) * accum;
}, 1);

console.log(result);
