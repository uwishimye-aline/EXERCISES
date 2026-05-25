let balance= 50000;
let withdrawAmount= 10000;

if (balance >=withdrawAmount){
console.log("the balance is enough for withdrawal.");
} else{
    console.log("Insufficient funds!");
}
if(balance===0){
    console.log("the balance is exactly 0.");
} else {
    console.log("The balance is not 0.");
}
if(!(withdrawAmount > balance)){
    console.log("the withdrawal amount is NOT greater than the balance.");
}else {
    console.log("Withdrawal amount exceeds balance!");
}


