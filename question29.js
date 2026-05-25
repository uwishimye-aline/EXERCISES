let donationAmount = 15000;
let isVerified = true;

if (donationAmount > 10000) {
    console.log("Donation is above 10000.");
} else {
    console.log("Donation is 10000 or less.");
}

if (isVerified==true) {
    console.log("The user is verified.");
} else {
    console.log("User is not verified.");
}

if (donationAmount > 10000 && isVerified==true) {
    console.log("Donation qualifies for recognition.");
} else {
    console.log("Donation does not qualify.");
}