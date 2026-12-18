
// bill.js - split the bill between friends

const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;

const eachShare = (bill - leftover) / friends;

const isEven = friends % 2 === 0;
const isOdd = friends % 2 !== 0;

const canPay = wallet >= eachShare && bill > 0;

console.log("Total bill:", bill);
console.log("Friends:", friends);
console.log("Each friend pays:", eachShare);
console.log("Leftover:", leftover);
console.log("Friends number is even:", isEven);
console.log("Friends number is odd:", isOdd);
console.log("Can pay:", canPay);

const invalidNumber = Number("ten");
console.log('Number("ten"):', invalidNumber);

// Number("ten") returns NaN because "ten" is not a valid number.
