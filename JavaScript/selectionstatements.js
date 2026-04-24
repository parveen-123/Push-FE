// If Statement - A student is eligible for voting if age ≥ 18.
let age = Number(prompt("Enter your age: "));
if(age >= 18) {
    document.writeln("Eligible for vote.");
}
document.writeln("<br>");
document.writeln("<br>");

//If-Else Statement - Write a program to check if a number is positive or negative.
let num =  Number(prompt("Enter a number"));
if(num > 0) {
    document.writeln("Positive number");
}
else {
    document.writeln("Negative number");
}
document.writeln("<br>");
document.writeln("<br>");

//If-Else Ladder- Check if a number is positive, negative, or zero.
let n = Number(prompt("Enter a number:"));
if(n > 0) {
    document.writeln("Number is Positive");
}
else if(n < 0) {
    document.writeln("Number is Negative");
}
else {
    document.writeln("Zero");
}
document.writeln("<br>");
document.writeln("<br>");

//Nested If - A student passes if marks ≥ 40. If marks ≥ 80, show “Distinction”.
let marks = Number(prompt("Enter your marks"));
if(marks >= 40) {
    //document.writeln("Pass");
    if(marks >= 80) {
        document.writeln("Distinction");
    } else {
        document.writeln("Pass")
    }
} else {
    document.writeln("Fail");
}
document.writeln("<br>");
document.writeln("<br>");

//Switch Case 1. Print the grade based on letter (A=Excellent, B=Good, C=Average, D=Poor).
let grade = prompt("Enter your Grade");
switch(grade) {
    case "A":
        document.writeln("Excellent");
    case "B":
        document.writeln("Good");
    case "C":
        document.writeln("Average");
    case "D":
        document.writeln("Poor");
    default:
        document.writeln("Invalid Grade");
}
document.writeln("<br>");
document.writeln("<br>");

// 2. print the season based on months in the year (3,4,5,6 - summer) (11,12,1,2 - winter) (7,8,9,10 - rainy) 
let month = Number(prompt("Enter month number"));
switch(month) {
    case 1:
        document.writeln("Winter");
    case 2:
        document.writeln("Winter");
    case 3:
        document.writeln("Summer");
    case 4:
        document.writeln("Summer");
    case 5:
        document.writeln("Summer");
    case 6:
        document.writeln("Summer");
    case 7:
        document.writeln("Rainy");
    case 8:
        document.writeln("Rainy");
    case 9:
        document.writeln("Rainy");
    case 10:
        document.writeln("Rainy");
    case 11:
        document.writeln("Winter");
    case 12:
        document.writeln("Winter");
    default:
        document.writeln("Invalid month number");
}
document.writeln("<br>");
document.writeln("<br>");

//else if - ladder
let mark = Number(prompt("Enter marks"));
if(mark < 100 && mark > 90) {
    document.writeln("A+");
}
