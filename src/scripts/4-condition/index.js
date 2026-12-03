// Remarque

console.log(Boolean("hello")); // true
console.log(Boolean(""));      // false
console.log(Boolean([]));      // true
console.log(Boolean({}));      // true
console.log(Boolean(0));       // false
console.log(Boolean(null));    // false

function checkUserAccess(username, isLoggedIn, isAdmin) {

    if (!username) {
        return "Please log in";
    } else if (!isLoggedIn) {
        return "Account not active";
    } else if (isAdmin) {
        return "Welcome, Admin!";
    } else {
        return "Welcome, User!";
    }

}

// Test 1 : Aucun utilisateur
console.log(checkUserAccess(null, false, false));
// Please log in

// Test 2 : Utilisateur non connecté
console.log(checkUserAccess("Jonathane", false, false));
// Account not active

// Test 3 : Administrateur connecté
console.log(checkUserAccess("Jonathane", true, true));
// Welcome, Admin!

// Test 4 : Utilisateur normal connecté
console.log(checkUserAccess("Jonathane", true, false));
// Welcome, User!