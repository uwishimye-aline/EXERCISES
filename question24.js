let temperature = 8;
let isRaining = true;

if (temperature < 10) {
    console.log("Temperature is below 10.");
} else {
    console.log("Temperature is 10 or above.");
}

if (isRaining==true) {
    console.log("It is raining.");
} else {
    console.log("It is not raining.");
}

if (temperature < 10 && isRaining==true) {
    console.log("Cold weather alert should be shown.");
} else {
    console.log("No cold weather alert.");
}