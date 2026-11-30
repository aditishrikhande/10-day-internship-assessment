// Day 6 - TypeScript Functions

interface Employee {
    id: number;
    name: string;
    salary: number;
}

// Function to calculate annual salary
function calculateAnnualSalary(monthlySalary: number): number {
    return monthlySalary * 12;
}

// Function to display employee details
function displayEmployee(employee: Employee): void {
    console.log("Employee ID:", employee.id);
    console.log("Employee Name:", employee.name);
    console.log("Monthly Salary:", employee.salary);
    console.log(
        "Annual Salary:",
        calculateAnnualSalary(employee.salary)
    );
}

const employee: Employee = {
    id: 101,
    name: "Aditi",
    salary: 35000
};

displayEmployee(employee);