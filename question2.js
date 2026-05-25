let marks = 75;
let hasCertificate = true;

if (marks >=70 ) {
    console.log("Marks are 70 or higher");
}else {
    console.log("Marks are below 70.");
}

if (hasCertificate===true) {
    console.log("The student has a certificate.");
} else {
    console.log("No certificate found.");
}

if (marks >= 70 || hasCertificate===true) {
    console.log("The student qualifies for admission.");
} else {
    console.log("The student does not qualify.");
}