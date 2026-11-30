// Day 5 - JavaScript Fundamentals

// 1. Variables
let employeeName = "Aditi";
const company = "ABC Technologies";
let salary = 30000;

// 2. Data Types
let age = 22;
let isEmployee = true;
let skills = ["JavaScript", "HTML", "CSS"];
let employee = {
    id: 101,
    name: employeeName,
    department: "IT",
    salary: salary
};

// 3. Normal Function
function greet(name) {
    return "Welcome " + name;
}

// 4. Arrow Function
const calculateBonus = (salary) => salary * 0.10;

// 5. Template Literal
console.log(`Employee Name: ${employeeName}`);
console.log(`Company: ${company}`);
console.log(`Salary: ${salary}`);

// 6. Array Methods
console.log("Skills:", skills);
console.log("Uppercase Skills:", skills.map(skill => skill.toUpperCase()));

// 7. Destructuring
const { id, name, department } = employee;

console.log("Employee ID:", id);
console.log("Employee Name:", name);
console.log("Department:", department);

// 8. Spread Operator
let updatedSkills = [...skills, "React"];

console.log("Updated Skills:", updatedSkills);

// 9. Rest Operator
function addNumbers(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}

// 10. Function Calls
console.log(greet(employeeName));
console.log("Bonus:", calculateBonus(salary));
console.log("Total:", addNumbers(10, 20, 30));