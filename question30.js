let hoursParked = 7;
let paymentCompleted = false;

if (hoursParked > 5) {
    console.log("Parking exceeded 5 hours.");
} else {
    console.log("Parking is within 5 hours.");
}

if (paymentCompleted==true) {
    console.log("Payment is completed.");
} else {
    console.log("Payment is not completed.");
}

if (hoursParked > 5 && !(paymentCompleted==true)) {
    console.log("Penalty applies.");
} else {
    console.log("No penalty.");
}