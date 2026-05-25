let fuelAvailable = 100;
let fuelNeeded = 40;

if (fuelAvailable >= fuelNeeded) {
    console.log("Enough fuel exists.");
} else {
    console.log("Not enough fuel.");
}

if (fuelAvailable === 0) {
    console.log("Fuel is empty.");
} else {
    console.log("Fuel is available.");
}

if (!(fuelNeeded > fuelAvailable)) {
    console.log("Fuel needed is NOT greater than available fuel.");
} else {
    console.log("Fuel needed exceeds available fuel.");
}