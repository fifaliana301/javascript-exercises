const obj1 = {
    a: 1,
    b: 2
};

const obj2 = {
    ...obj1,
    c: 3
};

console.log(obj2);

// { a: 1, b: 2, c: 3 }

export function objectOperation(obj1, obj2, operation){
    switch(operation) {
        case "copy":
            return {...obj1};
        case "merge": {
            return {...obj1, ...obj2}
        }
        default:
            return "Opération invalide";
    }
}