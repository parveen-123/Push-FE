// try {
//     let x = 30 / a;
// }
// catch (e) {
//     console.log("Eroor occured:", e.message);
// }

// // finally cannot be wriiten without try
// finally{ 
//     console.log("This always executes");
// }

function checkAge(age) {
    if(age < 18) {
        throw "You are under age"
    }
    return "You are allowed"
}
try{
    console.log(checkAge(10));
} catch(error) {
    console.log(error);
}
