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


// PART 1: LOGIN FUNCTION
function login(username, password) {

    let index = users.indexOf(username);

    if (index === -1) {
        console.log("Login Failed: User account not found.");
        return false;
    }

    else if (!isAccountActive[index]) {
        console.log("Security Lock: Account is suspended. Contact an Admin.");
        return false;
    }

    else if (passwords[index] === password) {
        console.log("Authentication Successful!");
        return true;
    }

    else {
        console.log("Login Failed: Incorrect password.");
        return false;
    }
}


// PART 2: ROLE VERIFICATION AND MENU
function verifyRoleAndMenu(username, claimedRole) {

    let index = users.indexOf(username);

    if (roles[index] !== claimedRole) {
        console.log(`Security Alert: Role mismatch for ${username}. Access denied.`);
        return false;
    }

    else {
        switch (claimedRole) {

            case "Student":
                console.log(`Welcome Student ${username}!`);
                console.log("[1] Check Graduation Eligibility");
                console.log("[2] Submit Bonus Lab Code");
                return true;

            case "Teacher":
                console.log(`Welcome Teacher ${username}!`);
                console.log("[1] Award Student Points");
                console.log("[2] Suspend Student Account");
                return true;

            case "Admin":
                console.log(`Welcome Admin ${username}!`);
                console.log("[1] Register New Student");
                console.log("[2] Delete User Account");
                return true;

            default:
                console.log("Invalid Role.");
                return false;
        }
    }
}


// PART 3: ROLE-BASED ACTION FUNCTION
function executeRoleAction(username, role, actionChoice, targetInput, extraValue) {

    // STUDENT ACTIONS
    if (role === "Student") {

        let studentIndex = users.indexOf(username);

        if (actionChoice === "1") {

            if (
                isAccountActive[studentIndex] &&
                (
                    coursePoints[studentIndex] >= 80 ||
                    (
                        coursePoints[studentIndex] >= 70 &&
                        targetInput === "HONORS-PASS"
                    )
                )
            ) {
                console.log(`Congratulations ${username}! You qualify for graduation.`);
                console.log(`Your current points: ${coursePoints[studentIndex]}`);
            }

            else {
                console.log(`${username}, you do not qualify for graduation yet.`);
                console.log(`Your current points: ${coursePoints[studentIndex]}`);
            }

            return true;
        }

        else if (actionChoice === "2") {

            if (
                (targetInput === "JS-PRO" || targetInput === "DOM-MASTER") &&
                coursePoints[studentIndex] < 100
            ) {
                coursePoints[studentIndex] = Math.min(
                    coursePoints[studentIndex] + 15,
                    100
                );

                console.log("Bonus Lab Code Accepted!");
                console.log(`Updated points: ${coursePoints[studentIndex]}`);
            }

            else {
                console.log("Bonus Lab Code Rejected.");

                if (
                    targetInput !== "JS-PRO" &&
                    targetInput !== "DOM-MASTER"
                ) {
                    console.log("Reason: Invalid bonus code.");
                }

                else {
                    console.log("Reason: Maximum points already reached.");
                }
            }

            return true;
        }

        else {
            console.log("Invalid Student option.");
            return false;
        }
    }


    // TEACHER ACTIONS
    else if (role === "Teacher") {

        let targetIndex = users.indexOf(targetInput);

        if (
            targetIndex === -1 ||
            roles[targetIndex] !== "Student"
        ) {
            console.log("Error: Target must be an existing Student.");
            return false;
        }

        else {

            if (actionChoice === "1") {

                let bonus = Number(extraValue); 

                if (
                    isAccountActive[targetIndex] &&
                    bonus > 0 &&
                    bonus <= 30
                ) {
                    coursePoints[targetIndex] = Math.min(
                        coursePoints[targetIndex] + bonus,
                        100
                    );

                    console.log(`Points awarded to ${targetInput}.`);
                    console.log(`Updated points: ${coursePoints[targetIndex]}`);
                }

                else {
                    console.log("Denied: Student is inactive or point value (1-30) is invalid.");
                }

                return true;
            }

            else if (actionChoice === "2") {

                if (!isAccountActive[targetIndex]) {
                    console.log(`${targetInput} is already suspended.`);
                }

                else {
                    isAccountActive[targetIndex] = false;

                    console.log(`Suspended: ${targetInput} has been locked out.`);
                }

                return true;
            }

            else {
                console.log("Invalid Teacher option.");
                return false;
            }
        }
    }


    // ADMIN ACTIONS
    else if (role === "Admin") {

        if (actionChoice === "1") {

            if (
                !users.includes(targetInput) &&
                targetInput.length >= 4 &&
                extraValue.length >= 6
            ) {
                users.push(targetInput);
                passwords.push(extraValue);
                roles.push("Student");
                isAccountActive.push(true);
                coursePoints.push(50);

                console.log("New Student Registered Successfully!");
                console.log("Updated Users: " + users.join(", "));
            }

            else {
                console.log("Registration Failed: Username taken or credentials too short.");
            }

            return true;
        }

        else if (actionChoice === "2") {

            let targetIndex = users.indexOf(targetInput);

            if (targetIndex === -1) {
                console.log("Error: User not found.");
                return false;
            }

            else if (
                targetInput === username ||
                roles[targetIndex] === "Admin"
            ) {
                console.log("Blocked: Cannot delete yourself or another Admin.");
                return false;
            }

            else {
                users.splice(targetIndex, 1);
                passwords.splice(targetIndex, 1);
                roles.splice(targetIndex, 1);
                isAccountActive.splice(targetIndex, 1);
                coursePoints.splice(targetIndex, 1);

                console.log("User Deleted Successfully!");
                console.log("Remaining Users: " + users.join(", "));
                return true;
            }
        }

        else {
            console.log("Invalid Admin option.");
            return false;
        }
    }

    else {
        console.log("Unauthorized Role.");
        return false;
    }
}


// PART 4: TERMINAL EXECUTION FLOW

console.log("===== DREAMIZE CAMPUS COMMAND CENTER =====");

rl.question("Enter Username: ", function(username) {

    rl.question("Enter Password: ", function(password) {

        let authenticated = login(username, password);

        if (!authenticated) {
            rl.close();
        }

        else {

            rl.question("Enter Your Role (Student/Teacher/Admin): ", function(role) {

                let verified = verifyRoleAndMenu(username, role);

                if (!verified) {
                    rl.close();
                }

                else {

                    rl.question("Choose Action: ", function(actionChoice) {

                        rl.question("Enter Target Username or Code: ", function(targetInput) {

                            rl.question("Enter Extra Value (Password/Points): ", function(extraValue) {

                                executeRoleAction(
                                    username,
                                    role,
                                    actionChoice,
                                    targetInput,
                                    extraValue
                                );

                                rl.close();
                            });
                        });
                    });
                }
            });
        }
    });
});