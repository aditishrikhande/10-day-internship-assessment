// Day 6 - TypeScript Generics

// Generic function
function displayData<T>(data: T): void {
    console.log("Data:", data);
}

// Generic array function
function displayArray<T>(items: T[]): void {
    items.forEach((item) => {
        console.log(item);
    });
}

// Test with different data types
displayData<string>("Welcome to TypeScript");
displayData<number>(100);
displayData<boolean>(true);

// Employee data
interface Employee {
    id: number;
    name: string;
}

const employees: Employee[] = [
    { id: 101, name: "Aditi" },
    { id: 102, name: "Rahul" },
    { id: 103, name: "Priya" }
];

console.log("Employee List:");
displayArray<Employee>(employees);