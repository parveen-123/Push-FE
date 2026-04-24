//---------- Looping constructs ---------------------

//For Loop - Print the first 10 natural numbers.
for(let i=1; i<=10; i++) {
    console.log(i);
}

//While Loop - Print numbers from 1 to 5 using while loop.
let j = 1;
while(j <= 5) {
    console.log(j);
    j++;
}

//Do-While Loop: ATM machine: Keep asking PIN until the user enters 1234.
let pin;
do {
    pin = Number(prompt("Enter PIN:"));
} while (pin !== "1234");
alert("PIN accepted!");

//For…of Loop - Print all fruits in a basket. 
let fruits = ["Apple", "Cherry", "mango"];
for(let f of fruits){
    console.log(f)
}


//For…in - Print all student details from an object.
let studentDetails = {

}


//forEach Loop - Print the squares of all numbers in an array.

function seasonPrint(month) {
    switch(month) {
        case 1,2,11,12:
            return "Winter";
        case 3,4,5:
            return "Summer"; 
        case 6,7,8,9:
            return "Rainy";
    }
}
let season = seasonPrint(5);
document.writeln(season);