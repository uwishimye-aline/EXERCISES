let availableSeats = 20;
let requestedSeats = 5;

if (availableSeats >= requestedSeats) {
    console.log("Enough seats exist.");
} else {
    console.log("Not enough seats.");
}

if (availableSeats === 0) {
    console.log("The bus is full.");
} else {
    console.log("The bus has available seats.");
}

if (!(requestedSeats > availableSeats)) {
    console.log("Requested seats are NOT more than available.");
} else {
    console.log("Requested seats exceed available seats.");
}