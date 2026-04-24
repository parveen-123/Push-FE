//alert() - generates an  alert message
alert("Welcome to JavaSscript");

//confirm() =  checks yes or no returns true or false
let res = confirm("Do you want to learn JS");
document.writeln("User clicked " , res);
document.writeln("<br>")
if(res) {
    document.writeln("Agreed for JS");
}
else {
    document.writeln("Disagree for JS");
}
document.writeln("<br>")
document.writeln("<br>")


//propmt() - Usre input
const name = prompt("Enter the name");

var a = Number(prompt("Enteer first number"));
var b = Number(prompt("Enteer first number"));
var c = a + b;
alert("The sum is: "+ (a + b));
document.writeln("<h1>Welcome</h1> : ", name);