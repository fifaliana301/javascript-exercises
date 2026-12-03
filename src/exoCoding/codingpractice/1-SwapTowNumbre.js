function swap(a, b) {
    let temp = a;

    a = b;
    b = temp;

    return [a, b];
}

function swapTwo(a, b) {
    [a, b] = [b, a];

    return [a, b];
}

console.log(swap(1, 2)); // [2, 1]

// Tests
console.log(swap(1, 2));     // [2, 1]
console.log(swap("a", "b")); // ["b", "a"]

