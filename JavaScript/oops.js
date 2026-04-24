//Object orientation programming by creating object
//Creating an object
let Student = {
    "sname" : "Parveen",
    sage : 21,
    cgpa : 8.9,
    study: function() {
        console.log(Student.sname, "studies");
    },
    sleep : function() {
        console.log(Student.sname, " is sleeping");
    }
};
console.log(Student.sname);
console.log(Student.sage);
console.log(Student.cgpa);
Student.study();
Student.sleep();

//Class - oo by class
class Student1 {
    stuname = "Parru";
    stuage = 23;

    study() {
        console.log("Student studies");
    }
}
const s = new Student1();
console.log(s.stuname);
console.log(s.stuage);
s.study();



//OOP through reference 
/*class Employee {
    work() {
        console.log("Employee works");
    }
    project() {
        console.log("Employee does project");
    }
}
const e1 = new Employee();
e1.ename = "Abhi";
e1.esalary = 10000;
e1.erole = "Developer";
console.log(e1.ename, e1.eid, e1.esalary, e1.erole);
e1.work();
e1.project();*/

//OOP through constructors
class Employee {
    constructor(eid, ename, esalary, erole) {
        this.ename = ename;
        this.eid = eid;
        this.esalary = esalary;
        this.erole = erole;
    }
    work() {
        console.log(this.ename, " is working");
    }
    project() {
        console.log(this.ename, " work on ERP project");
    }
    display() {
        console.log("Eid: " + this.eid);
        console.log("Ename: " + this.ename);
        console.log("ESalary: " + this.esalary);
        console.log("ERole: " + this.erole);
    }
}

const e1 = new Employee(1, "Abhi", 10000, "dev");
e1.work();
e1.project();
e1.display();


const e2 = new Employee(2, "Bavesh", 40000, "Test engineer");
e2.work();
e2.project();
e2.display();