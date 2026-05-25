let age = 15;
let parentPermission = true;

if (age >= 18) {
    console.log("Age is 18 or older.");
} else {
    console.log("Age is below 18.");
}

if (parentPermission==true) {
    console.log("Parental permission exists.");
} else {
    console.log("No parental permission.");
}

if (age >= 18 && parentPermission==true) {
    console.log("Access is granted.");
} else {
    console.log("Access denied.");
}