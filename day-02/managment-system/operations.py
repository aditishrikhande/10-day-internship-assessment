import json
from pathlib import Path

DATA_FILE = Path(__file__).with_name("employees.json")


# Load employee records
def load_employees():
    try:
        with open(DATA_FILE, "r") as file:
            return json.load(file)

    except FileNotFoundError:
        return []

    except json.JSONDecodeError:
        print("Error: Invalid JSON file.")
        return []


# Save employee records
def save_employees(employees):
    with open(DATA_FILE, "w") as file:
        json.dump(employees, file, indent=4)


# Add employee
def add_employee(employees):
    emp_id = input("Enter Employee ID: ").strip()

    if any(emp["id"] == emp_id for emp in employees):
        print("Employee ID already exists!")
        return

    name = input("Enter Employee Name: ").strip()
    department = input("Enter Department: ").strip()

    if not name or not department or not emp_id:
        print("All fields are required!")
        return

    try:
        salary = float(input("Enter Salary: "))

        if salary < 0:
            print("Salary cannot be negative!")
            return

    except ValueError:
        print("Enter a valid salary!")
        return

    employee = {
        "id": emp_id,
        "name": name,
        "department": department,
        "salary": salary
    }

    employees.append(employee)
    save_employees(employees)

    print("Employee added successfully!")


# Update employee
def update_employee(employees):
    emp_id = input("Enter Employee ID to update: ").strip()

    for emp in employees:
        if emp["id"] == emp_id:

            name = input("Enter New Name: ").strip()
            department = input("Enter New Department: ").strip()

            try:
                salary = float(input("Enter New Salary: "))

                if salary < 0:
                    print("Salary cannot be negative!")
                    return

            except ValueError:
                print("Invalid salary!")
                return

            if not name or not department:
                print("All fields are required!")
                return

            emp["name"] = name
            emp["department"] = department
            emp["salary"] = salary

            save_employees(employees)

            print("Employee updated successfully!")
            return

    print("Employee not found!")


# Delete employee
def delete_employee(employees):
    emp_id = input("Enter Employee ID to delete: ").strip()

    for emp in employees:
        if emp["id"] == emp_id:
            employees.remove(emp)
            save_employees(employees)
            print("Employee deleted successfully!")
            return

    print("Employee not found!")


# Search employee
def search_employee(employees):
    keyword = input("Enter ID or Name to search: ").strip().lower()

    found = False

    for emp in employees:
        if (keyword == emp["id"].lower()
                or keyword in emp["name"].lower()):

            print(emp)
            found = True

    if not found:
        print("Employee not found!")


# Display all employees
def list_employees(employees):
    if not employees:
        print("No employee records found!")
        return

    print("\n======= EMPLOYEE LIST =======")

    for emp in employees:
        print("---------------------------")
        print("ID:", emp["id"])
        print("Name:", emp["name"])
        print("Department:", emp["department"])
        print("Salary:", emp["salary"])


# Filter by department
def filter_department(employees):
    department = input("Enter Department: ").strip().lower()

    found = False

    for emp in employees:
        if emp["department"].lower() == department:
            print(emp)
            found = True

    if not found:
        print("No employees found in this department!")


# Sort employees
def sort_employees(employees):
    print("1. Sort by Name")
    print("2. Sort by Salary")

    choice = input("Enter choice: ")

    if choice == "1":
        sorted_employees = sorted(
            employees, key=lambda emp: emp["name"].lower()
        )

    elif choice == "2":
        sorted_employees = sorted(
            employees, key=lambda emp: emp["salary"]
        )

    else:
        print("Invalid choice!")
        return

    for emp in sorted_employees:
        print(emp)


# Employee statistics
def employee_statistics(employees):
    if not employees:
        print("No employee records found!")
        return

    salaries = [emp["salary"] for emp in employees]

    print("\n======= EMPLOYEE STATISTICS =======")
    print("Total Employees:", len(employees))
    print("Highest Salary:", max(salaries))
    print("Average Salary:", sum(salaries) / len(salaries))
    print("Minimum Salary:", min(salaries))