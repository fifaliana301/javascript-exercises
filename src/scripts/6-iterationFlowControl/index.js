import { iterateArray } from "./1-arrayIterables";
import { iterateObjectKeys } from "./2-objectKeys";



let vegetables = ["carrot", "broccoli", "spinach"];
iterateArray(vegetables);
// Output: carrot, broccoli, spinach

let car = { make: "Toyota", model: "Camry", year: 2020 };
iterateObjectKeys(car);
// Output: make: Toyota, model: Camry, year: 2020   

