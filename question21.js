let stock = 200;
let soldItems = 50;

if (stock > soldItems) {
    console.log("Stock is greater than sold items.");
} else {
    console.log("Stock is not greater than sold items.");
}

if (stock === 0) {
    console.log("Stock is 0.");
} else {
    console.log("Stock is available.");
}

if (!(soldItems > stock)) {
    console.log("Sold items are NOT more than stock.");
} else {
    console.log("Sold items exceed stock!");
}