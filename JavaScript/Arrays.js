
let movies = ["KGF", "Devara", "I", "RRR"];
// when we use number of methods in arrays then its called function chaining or method chaining
console.log(movies.indexOf("Devara")); // fetch the index and returns index
console.log(movies.indexOf("Salaar")); // -1
console.log(movies.includes("I")); //check if the element in includes in the array or not and returns true or false
console.log(movies.includes("Toxic"));
console.log(movies.sort()); // Sorts in assending order
console.log(movies.sort().reverse()); //sorts in descending order
console.log(movies[3]);
movies.push("Salaar"); //push() - inserts at the end
movies.unshift("Toxic"); //unshift() - insterts at the begining
movies.pop(); //pop() - removes at the end
movies.shift(); //shift() - starting element will be removed
console.log(movies);

//Using Constructor
let numbers = new Array(1, 2, 3, 4, 5);
console.log(numbers[3]);
//Splice changes original array
//array .splice(start index, deletecount, item1, item2,(elements for replacing where we can delete) ....)
numbers.splice(1, 3); //In order to get in between the array splice(starting position, no of elements)
numbers.splice(3, 1, 4, 44, 444);
console.log(numbers);

let n = [10, 20, 30, 40];
console.log(n);
n.splice(1,3);
n.splice(3, 1, 600, 500,);
console.log(n);

//Slice - Returns new array
let number = [1, 2, 3, 4, 5, 6];
//slice(starting index, endindex-1)
let res = number.slice(1, 4); //Returns from index one to index 3(index-1)
console.log(res); //o/p :- [2, 3, 4]
let r = number.slice(-3);// Returns from the last - o/p :- [4, 5, 6]
console.log(r);
console.log(number);

//For each loop - it automatically points at the first posithion and its increments automatically , there is no need of  writr e condition
let num = [1,2,3,4,5]
double = [];
//num.forEach(n => console.log(n*2));
num.forEach(n => double.push(n*2));
console.log(double)
num.forEach(n => double.push(n*n));
console.log(double)

let a = [45,20,12,3];
a.sort((a,b) =>a - b);//It will sorts the large number a-b--ascendiing b-a /a+b ==descending
console.log(a)
a.sort((a,b) => b-a);
console.log(a)
a.sort((a,b) => a+b);
console.log(a)
//--------------------------------------------------------------------------------//
//i-order functions - map, filter, reduce
//Map - stores in new array
let i = [1,2,3];
let squared = i.map(a => a * a)
console.log(squared);

//Filters based on condition - stores in new array
let j = [1,2,3,4,5,6];
let even = j.filter(j => j%2==0);
console.log(even);

//Reduce
let k = [1, 2, 3, 4, 5];
let total = k.reduce((num, sum)=>sum+num, 0);
console.log(total);

//Concat - concates one with another array
let x = [1,2,3];
let y = [4,5,6];
let z = x.concat(y);
console.log(z);
let t = y.concat(x);
console.log(t)

//Join - joins elements inside an array
let movie = ["KGF", "Devara", "Toxic"];
let f = movie.join("-");
console.log(f);

//without concat method merge two arrays
let p = [1, 2, 3,4,5];
let q = [7,8,9];


//Destructuring of arrays ex" JSON file
let fruits = ["apple", "banana", "cherry"];
let [e, g, h] = fruits;
console.log(e);
console.log(g);
console.log(h);