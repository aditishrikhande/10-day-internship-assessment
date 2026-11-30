// Day 6 - TypeScript Basics

// 1. Primitive data types
let employeeName: string = "Aditi";
let employeeAge: number = 22;
let isActive: boolean = true;

// 2. Array
let skills: string[] = ["JavaScript", "React", "Python"];

// 3. Object
let employee: {
    id: number;
    name: string;
    salary: number;
} = {
    id: 101,
    name: "Aditi",
    salary: 35000
};

// 4. Display details
console.log("Employee Name:", employeeName);
console.log("Employee Age:", employeeAge);
console.log("Active:", isActive);
console.log("Skills:", skills);
console.log("Employee Details:", employee);