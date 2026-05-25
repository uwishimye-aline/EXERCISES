let username = "admin";
let password = "12345";

if (username === "admin") {
    console.log("Username is correct.");
} else {
    console.log("Wrong username.");
}

if (password === "12345") {
    console.log("Password is correct.");
} else {
    console.log("Wrong password.");
}

if (username === "admin" && password === "12345") {
    console.log("Login successful!");
} else {
    console.log("Login failed.");
}