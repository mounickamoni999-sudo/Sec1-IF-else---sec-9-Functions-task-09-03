// SECTION 1 - IF / IF ELSE

var num = 15;

if (num > 10) {
    console.log("Number is big");
}

var age = 20;

if (age >= 18) {
console.log("Eligible to vote");
}

//Temperature Check//

let temperature = 35;

if (temperature > 30) {
console.log("Hot");
} else {
console.log("Cool");
}

//Positive or Negative//


let number = -5;

if (number >= 0) {
console.log("Positive");
} else {
console.log("Negative");
}

//Even or Odd//

let num1 = 8;

if (num1 % 2 === 0) {
console.log("Even number");
} else {
console.log("Odd number");
}

//ELSE IF//

let marks = 85;

if (marks >= 90) {
console.log("Grade A");
}
else if (marks >= 70) {
console.log("Grade B");
}
else if (marks >= 50) {
console.log("Grade C");
}
else {
console.log("Fail");
}

//Time Message//

let hour = 14;

if (hour < 12) {
console.log("Morning");
}
else if (hour < 17) {
console.log("Afternoon");
}
else if (hour < 20) {
console.log("Evening");
}
else {
console.log("Night");
}

//Score Result Program//
//Condition:

//Score ≥ 100 → Winner

//Score 50–99 → Good

//Below 50 → Try again//

let score = 75;

if (score >= 100) {
    console.log("Winner");
}
else if (score >= 50) {
    console.log("Good");
}
else {
    console.log("Try again");
}


//Largest Among 3 Numbers//
let a = 25;
let b = 40;
let c = 30;

if (a > b && a > c) {
    console.log("A is largest");
}
else if (b > a && b > c) {
    console.log("B is largest");
}
else {
    console.log("C is largest");
}

//Explanation

//Compare all numbers using && (AND) operator.//

//SWITCH//

let day = 1;

switch(day) {
case 1:
console.log("Monday");
break;

case 2:
console.log("Tuesday");
break;

case 3:
console.log("Wednesday");
break;

default:
console.log("Invalid day");
}

//Traffic Light Program//

let trafficLight = "Red";

switch(trafficLight) {

    case "Red":
        console.log("Stop");
        break;

    case "Yellow":
        console.log("Ready");
        break;

    case "Green":
        console.log("Go");
        break;

    default:
        console.log("Invalid signal");
}

//Month → Season Program//

let month = 12;

switch(month) {

    case 12:
    case 1:
    case 2:
        console.log("Winter");
        break;

    case 3:
    case 4:
    case 5:
        console.log("Summer");
        break;

    case 6:
    case 7:
    case 8:
        console.log("Rainy");
        break;

    case 9:
    case 10:
    case 11:
        console.log("Autumn");
        break;

    default:
        console.log("Invalid month");
}

//Role Message Program//

let role = "Admin";

switch(role) {

    case "Admin":
        console.log("Full Access");
        break;

    case "User":
        console.log("Limited Access");
        break;

    case "Guest":
        console.log("View Only");
        break;

    default:
        console.log("Invalid Role");
}

//Grade Performance Program//

let grade = "A";

switch(grade) {

    case "A":
        console.log("Excellent Performance");
        break;

    case "B":
        console.log("Good Performance");
        break;

    case "C":
        console.log("Average Performance");
        break;

    case "D":
        console.log("Poor Performance");
        break;

    default:
        console.log("Invalid Grade");
}

//For Loop

 //Print numbers 1 to 10//
 //-------------------------//

 for (let i = 1; i <= 10; i++) {
    console.log(i);
}


//Print numbers 10 to 1//
//-----------------------//

for (let i = 10; i >= 1; i--) {
    console.log(i);
}

//Print Even numbers from 1 to 20//

for (let i = 1; i <= 20; i++) {

    if (i % 2 === 0) {
        console.log(i);
    }

}

//Print Odd numbers from 1 to 20//

for (let i = 1; i <= 20; i++) {

    if (i % 2 !== 0) {
        console.log(i);
    }

}

//Multiplication Table of 5//

for (let i = 1; i <= 10; i++) {

    console.log("5 x " + i + " = " + (5 * i));

}

// WHILE Loop

//Print numbers 1 to 5//

let i = 1

while (i <= 5) {
    console.log(i);
    i++
}

//Print numbers 5 to 1//

let m = 5;

while (m >= 1) {
    console.log(m);
    m--
}

//Print even numbers from 1 to 10//

let s = 1;
while (s <= 10) {
    if (s % 2 === 0) {
        console.log(s);

    }

    s++;
    
}

//Print sum of numbers from 1 to 10//

let aa = 1;
let sum = 0;

while (aa <= 10) {

    sum = sum + aa;
    aa++;
}

console.log("Sum=", sum);

//Print square of numbers 1 to 5//


let v = 1;

while (v <= 5) {

    console.log("Square of", v, "=", v * v);

    v++;
}

//  do while //
//Print numbers 1 to 5//

let i2 = 1;

do {
    console.log(i2);
    i2++;
}
while (i2 <= 5);

//Print numbers 5 to 1//

let num2 = 5;

do {
    console.log(num2);
    num2--;
}
while (num2 >= 1);

//Print multiples of 3 up to 30//

let m2 = 3;

do {
    console.log(m2);
    m2 = m2 + 3;
}
while (m2 <= 30);

//Print numbers divisible by 4 from 1 to 20//

let s2 = 1;

do {

    if (s2 % 4 === 0) {
        console.log(s2);
    }

    s2++;
}
while (s2 <= 20);

//Print numbers until value reaches 10//

let value = 1;

do {
    console.log(value);
    value++;
}
while (value <= 10);

//Create string 'javascript' and print each character
// Script

let text = "javascript";

for (let char of text) {
    console.log(char);
}

//Create array ['apple','banana','orange'] and print each fruit

let fruits = ["apple", "banana", "orange"];

for (let fruit of fruits) {
    console.log(fruit);
}

//Count number of characters in string using for of

let word = "javascript";
let count = 0;

for (let letter of word) {
    count++;
}

console.log("Total characters =", count);

//Print only vowels from a string

let str = "javascript";

for (let ch of str) {

    if (
        ch === "a" ||
        ch === "e" ||
        ch === "i" ||
        ch === "o" ||
        ch === "u"
    ) {
        console.log(ch);
    }

}

//Print sum of numbers from an array [10,20,30]

let Numbers = [10, 20, 30];
let add = 0;

for (let num of Numbers) {
    add = add + num;
}

console.log("Add =", add);

//For In (Object)

// Create object student and print all values

let student = {
    name: "Mounica",
    age: 22,
    department: "CSE"
};

for (let key in student) {
    console.log(student[key]);
}

//Print all keys of an object using for in
let student1 = {
    name: "Mounica",
    age: 22,
    department: "CSE"
};

for (let key in student1) {
    console.log(key);
}

// Print key and value together

let student02 = {
    name: "Mounica",
    age: 22,
    department: "CSE"
};

for (let key in student02) {
    console.log(key + " : " + student02[key]);
}

//Functions

// Function to add two numbers

function addition(a, b) {
    return a + b;
}

let result = addition(5, 3);

console.log("Addition =", result);

//Function to find square of a number

function square(num) {
    return num * num;
}

let result1 = square(4);

console.log("Square =", result1);