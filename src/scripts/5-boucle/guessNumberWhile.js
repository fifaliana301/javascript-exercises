export function guessNumber(secret, guesses) {
    let i = 0;

    while (i < guesses.length) {
        if (guesses[i]=== secret){
            return `Nombre trouvé après ${i + 1} tentatives.`;
        }
        i++;
    }

    return "Nombre non trouvé.";
}

export function guessNumberOptimise(secret, guesses){
    let i = 0;
     while (i <guesses.length && guesses[i] !== secret) {
        i++
     }

     return i < guesses.length ? `Nombre trouvé après ${i + 1} tentatives.` : "Nombre non trouvé.";

}