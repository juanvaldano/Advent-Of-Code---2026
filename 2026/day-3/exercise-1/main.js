import { input } from "../input.js";

const logFlag = false;

const logData = (log) => {
  if (!logFlag) return;

  console.log(log);
};

const sampleInput = ["#####", "#####", "#####", "#####", "#####"];

const inputToUse = input;

let totalSquares = 0;

let distanceBetweenTrees = 1;

while (distanceBetweenTrees < inputToUse[0].length) {
  logData(`Distance between trees: ${distanceBetweenTrees}`);
  logData("----------");

  for (let i = 0; i < inputToUse.length - distanceBetweenTrees; i++) {
    for (let j = 0; j < inputToUse[i].length - distanceBetweenTrees; j++) {
      const positionOne = inputToUse[i][j];
      const positionTwo = inputToUse[i][j + distanceBetweenTrees];
      const positionThree = inputToUse[i + distanceBetweenTrees][j];
      const positionFour =
        inputToUse[i + distanceBetweenTrees][j + distanceBetweenTrees];

      logData(`Position (${i};${j}): ${positionOne}`);
      logData(`Position (${i};${j + distanceBetweenTrees}): ${positionTwo}`);
      logData(`Position (${i + distanceBetweenTrees};${j}): ${positionThree}`);
      logData(
        `Position (${i + distanceBetweenTrees};${j + distanceBetweenTrees}): ${positionFour}`,
      );

      logData("----------");

      const squareCheck = [
        positionOne,
        positionTwo,
        positionThree,
        positionFour,
      ].every((item) => item === "#");

      if (squareCheck) {
        totalSquares++;
      }
    }
  }

  logData("End of iteration");
  logData("----------");

  distanceBetweenTrees++;
}

console.log(`Total squares: ${totalSquares}`);
