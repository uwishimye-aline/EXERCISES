let orderAmount = 25000;
let isPremiumUser = false;

if (orderAmount > 20000) {
    console.log("Order amount is greater than 20000.");
} else {
    console.log("Order amount is 20000 or less.");
}


if (isPremiumUser===true) {
    console.log("The customer is a premium user.");
} else {
    console.log("The customer is not premium.");
}

if (orderAmount > 20000 || isPremiumUser) {
    console.log("Free delivery applies.");
} else {
    console.log("No free delivery.");
}