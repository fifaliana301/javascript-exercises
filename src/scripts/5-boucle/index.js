import { checkPin } from "./checkPinDoWhile.js";
import { findValueArray } from "./findValueArray.js";
import { guessNumber } from "./guessNumberWhile.js";

let target = 7;

let pin = "1234";

const numberArray = [4, 6, 2, 4, 8, 7, 9];
const attempts = ["1111", "2222", "4510", "1234", "3650"];

console.log(findValueArray(numberArray,target));
console.log(guessNumber(target, numberArray));
console.log(checkPin(pin, attempts));