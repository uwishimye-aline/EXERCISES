let subscriptionActive = true;
let internetConnected = true;

if (subscriptionActive==true) {
    console.log("Subscription is active.");
} else {
    console.log("Subscription is not active.");
}

if (internetConnected==true) {
    console.log("Internet is connected.");
} else {
    console.log("No internet connection.");
}

if (subscriptionActive==true && internetConnected==true) {
    console.log("Streaming can start.");
} else {
    console.log("Cannot start streaming.");
}
