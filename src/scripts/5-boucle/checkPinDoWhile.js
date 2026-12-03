export function checkPin(correctiPin, attempts) {
    let i = 0
    let pin;

    do {
        pin = attempts[i];
        i++;
    } while (pin !== correctiPin && i <attempts.length);

    if(pin === correctiPin){
        return `Code correct après ${i} tentatives.`
    }

    return "Code incorrect.";
}