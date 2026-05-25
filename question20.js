let paymentMade = true;
let coursePrice = 75000;

if (paymentMade==true) {
    console.log("Payment was made.");
} else {
    console.log("Payment not made.");
}

if (coursePrice > 50000) {
    console.log("Course price is above 50000.");
} else {
    console.log("Course price is 50000 or less.");
}

if (paymentMade==true) {
    console.log("Student can access the course.");
} else {
    console.log("Access denied. Please make payment.");
}