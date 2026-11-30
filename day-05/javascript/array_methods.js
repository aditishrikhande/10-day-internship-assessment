// Day 5 - JavaScript Array Methods

const employees = [
    { id: 1, name: "Aditi", salary: 30000, department: "IT" },
    { id: 2, name: "Rahul", salary: 45000, department: "HR" },
    { id: 3, name: "Priya", salary: 25000, department: "IT" },
    { id: 4, name: "Amit", salary: 50000, department: "Finance" },
    { id: 5, name: "Sneha", salary: 40000, department: "HR" }
];

// 1. map() - Get employee names
const names = employees.map(emp => emp.name);
console.log("Employee Names:", names);

// 2. filter() - Employees with salary above 30000
const highSalary = employees.filter(emp => emp.salary > 30000);
console.log("High Salary Employees:", highSalary);

// 3. reduce() - Calculate total salary
const totalSalary = employees.reduce(
    (total, emp) => total + emp.salary, 0
);
console.log("Total Salary:", totalSalary);

// 4. find() - Find employee by name
const found = employees.find(emp => emp.name === "Aditi");
console.log("Found Employee:", found);

// 5. some() - Check if any salary is above 45000
const hasHighSalary = employees.some(emp => emp.salary > 45000);
console.log("Any salary above 45000:", hasHighSalary);

// 6. every() - Check if all employees earn above 20000
const allAboveMinimum = employees.every(emp => emp.salary > 20000);
console.log("All earn above 20000:", allAboveMinimum);

// 7. sort() - Sort employees by salary (highest first)
const sortedEmployees = [...employees].sort(
    (a, b) => b.salary - a.salary
);
console.log("Employees Sorted by Salary:", sortedEmployees);

