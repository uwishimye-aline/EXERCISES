let age = 22;
let membershipPaid = true;

if (age >= 18) {
    console.log("Age is 18 or older.");
} else {
    console.log("Too young.");
}

if (membershipPaid==true) {
    console.log("Membership is paid.");
} else {
    console.log("Membership not paid.");
}

if (age >= 18 && membershipPaid==true) {
    console.log("User can access the gym.");
} else {
    console.log("Access denied.");
}