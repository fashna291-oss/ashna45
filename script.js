// city name
var city = prompt("Enter your city name");

if (city.toLowerCase() === "karachi"){
    alert("Welcome to city of lights");
}

// Gender
var gender = prompt("Enter your gender(male/female");

if(gender.toLowerCase() === "male"){
    alert("Good Morning Sir");
}else if(gender.toLowerCase() === "female"){
    alert("Good Morning Ma'am");
}

// Traffic Signal

var color = prompt("Enter traffic signal color (red/yellow/green)");

if(color.toLowerCase() === "red"){
    alert("Must Stop");
}else if(color.toLowerCase() === "yellow") {
    alert("Ready To Move");
}else if(color.toLowerCase() === "green"){
    alert("Move Now");
}

// Fuel Check
var fuel = prompt("Enter remaining fuel in litres");
fuel = parseFloat(fuel);

if(fuel < 0.25){
    alert("please refill the fuel in your car");
}

// a condition check

var a = 4;

if(++a === 5){
    alert("given condition for variable a is true");
}

// b 
var b = 82;
if(b++ === 83){
    alert("given condition for variable b is true");
}

// c 
var c = 12;
if(c++ === 13){
    alert("condition 1 is true");
}

if (c === 13){
    alert("condition 2 is true")
}


if(++c < 14){
    alert("condition 3 is true");
}

if(c === 14){
    alert("condition 4 is true");
}


// d

var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;

if(totalCost === laborCost + materialCost){
    alert("The cost equals");
}

// e

if(true){
    alert("True");
}

if (false){
    alert("False");
}

// f
if("car" < "cat"){
    alert("car is smaller than cat")
}

// Marks Sheet

// Subject marks input

var sub1 = +prompt("Enter marks for Subject 1");
var sub2 = +prompt("Enter marks for Subject 2");
var sub3 = +prompt("Enter marks for Subject 3");


// Total Marks 
var totalMarks = 300; 

// Obtained marks 
var obtainedMarks = sub1 + sub2 + sub3;

// Percentage

var percentage = (obtainedMarks / totalMarks) *100;


//  Grade & Remarks

var grade, remarks;

if(percentage >= 80){
    grade = "A-one";
    remarks = "Excellent";
}else if (percentage >= 70){
    grade = "A";
    remarks = "Good";
}else if (percentage >= 60){
    grade  = "B";
    remarks = "You need to improve";
}else {
    grade = "Fail";
    remarks = "Sorry";
}

// Output on screen
document.write("<h1>Marks Sheet </h1>");
document.write("Total Marks:" + totalMarks + "<br>");
document.write("Marks obtained:" + obtainedMarks + "<br>");
document.write("Percentage:" + percentage.toFixed(2) + "%<br>");
document.write("Grade:" + grade + "<br>");
document.write("Remarks:" + remarks + "<br>");

// Guess Game

var secretNumber = 7;
var userGuess = +prompt("Guess the secret number (1 to 10)");

if(userGuess === secretNumber){
    alert("Bingo! Correct answer");
}else if (userGuess + 1 === secretNumber || userGuess - 1 === secretNumber){
    alert("Close enough to the correct answer");
}else {
    alert("Try again!")
}

// Divide by 3

var num = +prompt("Enter a number");

if(num % 3 === 0){
    alert("The number is divisible by 3");
}else {
    alert("The Number is not divisible by 3");
}

// Even or odd Number

var num = +prompt("Enter a number");

if(num % 2 === 0){
    alert("Even Number");
}else {
    alert("Odd Number");
}

// Temperature Program 

var temp = +prompt("Enter temperature");

if(temp > 40){
    alert("It is too hot outside.")
}else if (temp > 30){
    alert("The Weather today is Normal.");
}else if (temp > 20){
    alert("Today's Weather is cool.");
}else if (temp > 10){
    alert("OMG! Today's weather is so Cool.");
}

// Calculator

var num1 = +prompt("Enter first number");
var num2 = +prompt("Enter second number");
var operation = prompt("Enter operation (+, -, *, /, %)");

if (operation === "+"){
    alert(num1 + num2);
}else if (operation === "-"){
    alert(num1 - num2);
}else if (operation === "*"){
    alert(num1 * num2);
}else if (operation === "/"){
     alert(num1 / num2);
}else if (operation === "%"){
     alert(num1 % num2);
}else {
    alert("Invalid Operation");
}


