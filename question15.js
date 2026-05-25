let passportValid = true;
let ticketPaid = true;

if (passportValid==true) {
    console.log("Passport is valid.");
} else {
    console.log("Passport is not valid.");
}

if (ticketPaid==true) {
    console.log("Ticket is paid.");
} else {
    console.log("Ticket is not paid.");
}

if (passportValid==true && ticketPaid==true) {
    console.log("Passenger can board.");
} else {
    console.log("Boarding denied.");
}           