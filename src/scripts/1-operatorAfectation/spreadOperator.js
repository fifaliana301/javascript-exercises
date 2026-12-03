
function arrayOperation(arr1, arr2, operation) {
    switch (operation) {
        case "copy":
            return [...arr1];

        case "merge":
            return [...arr1, ...arr2];

        case "add":
            return [...arr1, ...arr2];

        case "start":
            return [...arr2, ...arr1];

        default:
            return "Opération invalide";
    }
}

// Exemples
console.log(arrayOperation([1, 2, 3], [], "copy"));
// [1, 2, 3]

console.log(arrayOperation([1, 2, 3], [4, 5], "merge"));
// [1, 2, 3, 4, 5]

console.log(arrayOperation([1, 2, 3], [4, 5], "start"));
// [4, 5, 1, 2, 3]



function objectOperation(obj1, obj2, operation) {
    switch (operation) {
        case "copy":
            return { ...obj1 };

        case "merge":
            return { ...obj1, ...obj2 };

        case "update":
            return { ...obj1, ...obj2 };

        default:
            return "Opération invalide";
    }
}

const user = { name: "John", age: 25 };
const info = { city: "Paris", age: 30 };

console.log(objectOperation(user, {}, "copy"));
// { name: "John", age: 25 }

console.log(objectOperation(user, info, "merge"));
// { name: "John", age: 30, city: "Paris" }
