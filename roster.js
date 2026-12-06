const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// PARALLEL ARRAYS
let users = ["Mahboub", "Sadallah", "Souleyman", "Naomih"];

let passwords = [
    "Mahboub839",
    "Sadallah834",
    "Souleyman364",
    "Naomih123"
];

let roles = ["Student", "Student", "Teacher", "Admin"];

let isAccountActive = [true, false, true, true];

let coursePoints = [72, 45, 0, 0];

function printActiveUsers(users, roles, isAccountActive, coursePoints) {

    for (let i = 0; i < users.length; i++) {

        if (!isAccountActive[i]) {
            continue;
        }

        console.log(`${users[i]} (${roles[i]}) - Points: ${coursePoints[i]}`);
    }
}