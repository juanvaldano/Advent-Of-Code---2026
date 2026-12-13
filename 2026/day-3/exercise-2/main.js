import { input } from "../input.js";

const logFlag = false;

const logData = (log) => {
  if (!logFlag) return;

  console.log(log);
};

const checkSquare = (arrayToCheck) => {
  return arrayToCheck.every((item) => item === "#");
};

const getInitialSquareHits = (arrayToCheck, squarePositions, distance) => {
  let validSquares = 0;

  const isValidSquare = checkSquare([
    arrayToCheck[squarePositions.firstPos[0]][squarePositions.firstPos[1]],
    arrayToCheck[squarePositions.secondPos[0]][squarePositions.secondPos[1]],
    arrayToCheck[squarePositions.thirdPos[0]][squarePositions.thirdPos[1]],
    arrayToCheck[squarePositions.forthPos[0]][squarePositions.forthPos[1]],
  ]);

  if (isValidSquare) {
    validSquares++;
  }

  return validSquares;
};

const getTotalRotationHits = (arrayToCheck, squarePositions, distance) => {
  if (distance < 2) {
    logData(
      `Invalid distance. Needs to be 2 or greater. Distance passed: ${distance}`,
    );
    return 0;
  }

  let validSquares = 0;

  for (let i = 1; i < distance; i++) {
    const newFirstPos = [
      squarePositions.firstPos[0],
      squarePositions.firstPos[1] + i,
    ];
    const newSecondPos = [
      squarePositions.secondPos[0] + i,
      squarePositions.secondPos[1],
    ];
    const newThirdPos = [
      squarePositions.thirdPos[0] - i,
      squarePositions.thirdPos[1],
    ];
    const newForthPos = [
      squarePositions.forthPos[0],
      squarePositions.forthPos[1] - i,
    ];

    const isValidSquare = checkSquare([
      arrayToCheck[newFirstPos[0]][newFirstPos[1]],
      arrayToCheck[newSecondPos[0]][newSecondPos[1]],
      arrayToCheck[newThirdPos[0]][newThirdPos[1]],
      arrayToCheck[newForthPos[0]][newForthPos[1]],
    ]);

    if (isValidSquare) {
      validSquares++;
    }
  }

  return validSquares;
};

const getTotalSquares = (inputToUse) => {
  let totalSquares = 0;

  let distanceBetweenTrees = 1;

  while (distanceBetweenTrees < inputToUse[0].length) {
    for (let i = 0; i < inputToUse.length - distanceBetweenTrees; i++) {
      for (let j = 0; j < inputToUse[i].length - distanceBetweenTrees; j++) {
        const positionOne = [i, j];
        const positionTwo = [i, j + distanceBetweenTrees];
        const positionThree = [i + distanceBetweenTrees, j];
        const positionFour = [
          i + distanceBetweenTrees,
          j + distanceBetweenTrees,
        ];

        const positionsObject = {
          firstPos: positionOne,
          secondPos: positionTwo,
          thirdPos: positionThree,
          forthPos: positionFour,
        };

        totalSquares += getInitialSquareHits(
          inputToUse,
          positionsObject,
          distanceBetweenTrees,
        );
        totalSquares += getTotalRotationHits(
          inputToUse,
          positionsObject,
          distanceBetweenTrees,
        );
      }
    }

    distanceBetweenTrees++;
  }

  return totalSquares;
};

const total = getTotalSquares(input);

console.log(`Total: ${total}`);
