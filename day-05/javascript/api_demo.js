// Day 5 - API Demonstration using Fetch

const API_URL = "https://jsonplaceholder.typicode.com/users";

// 1. GET - Fetch employees from API
async function getEmployees() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch employees");
        }

        const employees = await response.json();

        console.log("\nGET - Employee List:");

        employees.slice(0, 5).forEach(employee => {
            console.log(employee.id, employee.name, employee.email);
        });

    } catch (error) {
        console.log("GET Error:", error.message);
    }
}

// 2. POST - Add a new employee
async function addEmployee() {
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: "Aditi",
                email: "aditi@example.com"
            })
        });

        const result = await response.json();
        console.log("\nPOST - Added Employee:", result);

    } catch (error) {
        console.log("POST Error:", error.message);
    }
}

// 3. PUT - Update employee
async function updateEmployee() {
    try {
        const response = await fetch(`${API_URL}/1`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: "Aditi Updated",
                email: "aditi.updated@example.com"
            })
        });

        const result = await response.json();
        console.log("\nPUT - Updated Employee:", result);

    } catch (error) {
        console.log("PUT Error:", error.message);
    }
}

// 4. DELETE - Delete employee
async function deleteEmployee() {
    try {
        const response = await fetch(`${API_URL}/1`, {
            method: "DELETE"
        });

        console.log("\nDELETE - Status:", response.status);

    } catch (error) {
        console.log("DELETE Error:", error.message);
    }
}

// Execute all API operations
async function main() {
    await getEmployees();
    await addEmployee();
    await updateEmployee();
    await deleteEmployee();
}

main();