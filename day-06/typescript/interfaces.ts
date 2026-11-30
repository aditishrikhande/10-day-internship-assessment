// Day 6 - TypeScript Interfaces

interface Employee {
    id: number;
    name: string;
    department: string;
    salary: number;
    isActive: boolean;
}

// Create employee objects
const employee1: Employee = {
    id: 101,
    name: "Aditi",
    department: "IT",
    salary: 35000,
    isActive: true
};

const employee2: Employee = {
    id: 102,
    name: "Rahul",
    department: "HR",
    salary: 30000,
    isActive: true
};

// Display employee information
function displayEmployee(employee: Employee): void {
    console.log("ID:", employee.id);
    console.log("Name:", employee.name);
    console.log("Department:", employee.department);
    console.log("Salary:", employee.salary);
    console.log("Active:", employee.isActive);
    console.log("-------------------");
}

displayEmployee(employee1);
displayEmployee(employee2);