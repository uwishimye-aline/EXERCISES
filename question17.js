let doorLocked = true;
let alarmOn = true;

if (doorLocked==true) {
    console.log("The door is locked.");
} else {
    console.log("The door is not locked.");
}

if (alarmOn==true) {
    console.log("The alarm is active.");
} else {
    console.log("The alarm is off.");
}

if (doorLocked==true && alarmOn==true) {
    console.log("The house is secure.");
} else {
    console.log("The house is not secure.");
}