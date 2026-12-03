let arr1 = [1, 2, 3];

let arr2 = [...arr1, 4, 5];

console.log(arr2); // [1, 2, 3, 4, 5]

export function arrayOperation(arr1, arr2, operation){
    switch(operation) {
        case "copy":
            return [...arr1];
        case "merge":
            return [...arr1, ...arr2];
        case "start":
            return [...arr2, ... arr1];
        default:
            return "Opération invalide"
    }
}