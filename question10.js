let temperature = 40;
let heartRate = 55;

if (temperature > 39) {
    console.log("Temperature is above 39.");
} else {
    console.log("Temperature is normal.");
}

if (heartRate < 60) {
    console.log("Heart rate is below 60.");
} else {
    console.log("Heart rate is normal.");
}

if (temperature > 39 && heartRate < 60) {
    console.log("Emergency! Both conditions are true.");
} else {
    console.log("No emergency.");
}