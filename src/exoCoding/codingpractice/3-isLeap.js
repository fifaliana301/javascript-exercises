function isLeap(year){
    let leap = false

    if(year % 4 === 0 && year % 100 !== 0 || year % 400 === 0){
        leap = true
    }
    return leap
}

// Explication :

// On garde la variable leap du stub, initialisée à False.
// Elle passe à True uniquement si l'année est divisible par 4 et que l'une de ces deux conditions est vraie : elle n'est pas divisible par 100, ou elle est divisible par 400.
// Sinon, leap reste False