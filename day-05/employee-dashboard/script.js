// Day 5 - Employee Management Dashboard

// 1. Employee JSON Data
let employees = [
    {
        id: 1,
        name: "Aditi",
        email: "aditi@gmail.com",
        department: "IT",
        salary: 30000
    },
    {
        id: 2,
        name: "Rahul",
        email: "rahul@gmail.com",
        department: "HR",
        salary: 40000
    },
    {
        id: 3,
        name: "Priya",
        email: "priya@gmail.com",
        department: "Finance",
        salary: 35000
    },
    {
        id: 4,
        name: "Amit",
        email: "amit@gmail.com",
        department: "IT",
        salary: 45000
    }
];

let editingId = null;

// 2. Get HTML Elements
const employeeTable = document.getElementById("employeeTable");
const searchInput = document.getElementById("searchInput");
const departmentFilter = document.getElementById("departmentFilter");
const sortSalary = document.getElementById("sortSalary");

const employeeForm = document.getElementById("employeeForm");
const form = document.getElementById("form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const departmentInput = document.getElementById("department");
const salaryInput = document.getElementById("salary");

// 3. Display Employees
function displayEmployees(data) {
    employeeTable.innerHTML = "";

    if (data.length === 0) {
        employeeTable.innerHTML =
            `<tr><td colspan="6">No employees found</td></tr>`;
        return;
    }

    data.forEach(employee => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${employee.id}</td>
            <td>${escapeHTML(employee.name)}</td>
            <td>${escapeHTML(employee.email)}</td>
            <td>${escapeHTML(employee.department)}</td>
            <td>₹${employee.salary}</td>
            <td>
                <button class="action-btn" data-action="view"
                    data-id="${employee.id}">View</button>

                <button class="action-btn" data-action="edit"
                    data-id="${employee.id}">Edit</button>

                <button class="action-btn delete-btn" data-action="delete"
                    data-id="${employee.id}">Delete</button>
            </td>
        `;

        employeeTable.appendChild(row);
    });
}

// Prevent HTML injection in displayed text
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// 4. Update Dashboard Summary
function updateSummary() {
    document.getElementById("totalEmployees").textContent =
        employees.length;

    document.getElementById("itEmployees").textContent =
        employees.filter(emp => emp.department === "IT").length;

    document.getElementById("hrEmployees").textContent =
        employees.filter(emp => emp.department === "HR").length;
}

// 5. Search, Filter and Sort
function applyFilters() {
    let filtered = [...employees];

    const searchText = searchInput.value.toLowerCase();

    filtered = filtered.filter(emp =>
        emp.name.toLowerCase().includes(searchText)
    );

    const department = departmentFilter.value;

    if (department !== "All") {
        filtered = filtered.filter(emp =>
            emp.department === department
        );
    }

    if (sortSalary.value === "low") {
        filtered.sort((a, b) => a.salary - b.salary);
    } else if (sortSalary.value === "high") {
        filtered.sort((a, b) => b.salary - a.salary);
    }

    displayEmployees(filtered);
}

// 6. Add Employee Button
document.getElementById("addEmployeeBtn").addEventListener("click", () => {
    editingId = null;
    form.reset();

    document.getElementById("formTitle").textContent = "Add Employee";
    employeeForm.hidden = false;
});

// 7. Add and Edit Employee
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const employeeData = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        department: departmentInput.value,
        salary: Number(salaryInput.value)
    };

    if (!employeeData.name || !employeeData.email ||
        !employeeData.department || employeeData.salary <= 0) {
        alert("Please enter valid employee details.");
        return;
    }

    if (editingId !== null) {
        employees = employees.map(emp =>
            emp.id === editingId
                ? { ...emp, ...employeeData }
                : emp
        );

        alert("Employee updated successfully!");
    } else {
        const newEmployee = {
            id: employees.length
                ? Math.max(...employees.map(emp => emp.id)) + 1
                : 1,
            ...employeeData
        };

        employees.push(newEmployee);
        alert("Employee added successfully!");
    }

    employeeForm.hidden = true;
    form.reset();
    editingId = null;

    updateSummary();
    applyFilters();
});

// 8. View, Edit and Delete Employees
employeeTable.addEventListener("click", function(event) {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    const employee = employees.find(emp => emp.id === id);

    if (!employee) return;

    if (action === "view") {
        alert(
            `Employee ID: ${employee.id}\n` +
            `Name: ${employee.name}\n` +
            `Email: ${employee.email}\n` +
            `Department: ${employee.department}\n` +
            `Salary: ₹${employee.salary}`
        );
    }

    if (action === "edit") {
        editingId = id;

        nameInput.value = employee.name;
        emailInput.value = employee.email;
        departmentInput.value = employee.department;
        salaryInput.value = employee.salary;

        document.getElementById("formTitle").textContent =
            "Edit Employee";

        employeeForm.hidden = false;
    }

    if (action === "delete") {
        const confirmDelete = confirm(
            "Are you sure you want to delete this employee?"
        );

        if (confirmDelete) {
            employees = employees.filter(emp => emp.id !== id);

            updateSummary();
            applyFilters();

            alert("Employee deleted successfully!");
        }
    }
});

// 9. Search and Filter Events
searchInput.addEventListener("input", applyFilters);
departmentFilter.addEventListener("change", applyFilters);
sortSalary.addEventListener("change", applyFilters);

// 10. Cancel Button
document.getElementById("cancelBtn").addEventListener("click", () => {
    employeeForm.hidden = true;
    form.reset();
    editingId = null;
});

// 11. Initial Dashboard
updateSummary();
applyFilters();