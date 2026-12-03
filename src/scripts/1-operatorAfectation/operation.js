
export function calculate(x, operation, number) {
    switch (operation) {
        case "+":
            return x + number;

        case "-":
            return x - number;

        case "*":
            return x * number;

        case "/":
            return number !== 0 ? x / number : "Division par zéro impossible";

        case "++":
            return x + 1;

        case "--":
            return x - 1;
       
        default:
            return "Opération invalide";
    }
}



export const calculateArrow = (x, operation, number = 1) => {
    const operations = {
        "+": () => x + number,
        "-": () => x - number,
        "*": () => x * number,
        "/": () => number !== 0 ? x / number : "Division par zéro impossible",
        "++": () => x + 1,
        "--": () => x - 1
    };

    return operations[operation]?.() ?? "Opération invalide";
};


