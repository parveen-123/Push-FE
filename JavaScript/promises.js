let p = new Promise((resolve, reject) => {
    app = "BMS"
    if(app === "BMS")
        resolve("1.Open BMS")
    else 
        reject("Please install BMS as it is not found")
})
p.then((step1)=>{
    console.log(step1)
    console.log("2.Search movie");
})
p.then(()=> {
    console.log("3.Select seats");
})
p.then(()=> {
    console.log("4.Book ticket");
})
p.catch((e)=> {
    console.log("Error occured:", e);
})
.finally(() => {
    console.log("Close BMS")
});






// p = new Promise((resolve, reject) => {
// 79
// setTimeout(() => {
// let app = "BMS";
// if (app === "BS") {
// 82
// resolve ("1. Open BookMyShow");
// } else {
// reject(new Error("BMS not found"));
// }, 2000);
// });
// p.then((app) => {
// return new Promise((resolve) => {
// setTimeout(() => {
// console.log('Opened ${app});
// resolve();
// }, 2000);
// });
// })
// .then(() => {
// return new Promise((resolve) => {
// setTimeout(() => {
// console.log("Search for a movie");
// resolve();
// 78 .then(() => {
// return new Promise((resolve) => {
// 80 setTimeout(() => {
// 81 console.log("Select Seats");
// resolve();
// 83
// }, 8000);
// 84
// });
// 85
// })
// }
// 86 .then(() => {
// 87
// return new Promise((resolve) => {
// 88
// setTimeout(() => {
// 89
// console.log("Ticket Booked");
// 90
// resolve();
// 91
// }, 1000);
// 92
// });
// 93 })
// 94 .catch((err) => {
// 95
// console.log(" Error:", err.message
// 96 })
// 97 .finally(() => {
// 98 setTimeout(() => {
// 99
// console.log(" Closed App");
// 100
// }, 6000);
// 101
// });