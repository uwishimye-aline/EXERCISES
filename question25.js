let booksBorrowed = 2;
let maxBooks = 5;

if (booksBorrowed < maxBooks) {
    console.log("Books borrowed are less than max allowed.");
} else {
    console.log("Borrowing limit reached or exceeded.");
}

if (booksBorrowed === maxBooks) {
    console.log("Borrowing limit is reached.");
} else {
    console.log("Limit not yet reached.");
}

if (booksBorrowed < maxBooks) {
    console.log("Another book can be borrowed.");
} else {
    console.log("Cannot borrow more books.");
}