let completedLessons = 15;
let quizPassed = true;

if (completedLessons > 10) {
    console.log("Completed lessons are above 10.");
} else {
    console.log("Not enough lessons completed.");
}

if (quizPassed==true) {
    console.log("Quiz is passed.");
} else {
    console.log("Quiz not passed.");
}

if (completedLessons > 10 && quizPassed==true) {
    console.log("Certificate should be awarded.");
} else {
    console.log("Certificate not awarded yet.");
}