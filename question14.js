let roomsAvailable = 12;
let roomsRequested = 3;

if (roomsAvailable > 0) {
    console.log("Rooms are available.");
} else {
    console.log("No rooms available.");
}

if (roomsAvailable === 0) {
    console.log("The hotel is full.");
} else {
    console.log("The hotel has rooms.");
}

if (roomsRequested <= roomsAvailable) {
    console.log("Requested rooms can be booked.");
} else {
    console.log("Not enough rooms for the request.");
}