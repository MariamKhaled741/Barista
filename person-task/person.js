class Person {
    constructor(name, id, age, address) {
        if (this.constructor === Person) {
            throw new Error("This is abstract class");
        }
        this.name = name;
        this.id = id;
        this.age = age;
        this.address = address;
    }
}

class Instructor extends Person {
    constructor(name, id, age, address, subject, baseSalary, bonus) {
        super(name, id, age, address);
        this.subject = subject;
        this.baseSalary = baseSalary;
        this.bonus = bonus;
    }

    calcSalary() {
        return this.baseSalary + this.bonus;
    }
}

class Employee extends Person {
    constructor(name, id, age, address, position, baseSalary, hours, rate) {
        super(name, id, age, address);
        this.position = position;
        this.baseSalary = baseSalary;
        this.hours = hours;
        this.rate = rate;
    }

    calcSalary() {
        return this.baseSalary + (this.hours * this.rate);
    }
}

class Student extends Person {
    constructor(name, id, age, address, department, level) {
        super(name, id, age, address);
        this.department = department;
        this.level = level;
    }

    calcGPA(c1,c2,c3,c4) {
        return (c1+c2+c3+c4)/4
    }
    calcHours(h1,h2,h3,h4,h5,h6) {
        return (h1+h2+h3+h4+h5+h6)
    }
}


let instractor = new Instructor("mariam", 1, 40, "alex", "Math", 15000, 3000);
let employee = new Employee("ali", 2, 35, "alex", "Accountant", 10000, 10, 100);
let stdudent = new Student("eman", 3, 22, "cairo", "CS");

console.log(`${instractor.id}- ${instractor.name} Salary is: ${instractor.calcSalary()}`);
console.log(`${employee.id}- ${employee.name} Salary is: ${employee.calcSalary()}`);
console.log(`${stdudent.id}- ${stdudent.name} Houres is: ${stdudent.calcHours(3,3,3,3,3,2)} and GPA is: ${stdudent.calcGPA(4, 3.5, 3.7, 4.0)} `);
