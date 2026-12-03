
export function findValueArray(arrayValue = [], target) {
    let found = false;

    for (let i = 0; i < arrayValue.length; i++) {
        if (arrayValue[i] === target) {
            console.log(`Found ${target} at index ${i}`);
            found = true;
            break;
        }
    }

    return found;
}

/// Return index Imediatement

// export function findValueArray(arrayValue = [], target) {

//     for (let i = 0; i < arrayValue.length; i++) {
//         if (arrayValue[i] === target) {
//             return i;
//         }
//     }

//     return -1;
// }

