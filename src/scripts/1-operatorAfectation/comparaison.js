
export function compare(a, operator, b) {
    switch (operator) {
        case "==":
            return a == b;

        case "===":
            return a === b;

        case ">":
            return a > b;

        case "<":
            return a < b;

        case ">=":
            return a >= b;

        case "<=":
            return a <= b;

        default:
            return "Opérateur invalide";
    }
}

