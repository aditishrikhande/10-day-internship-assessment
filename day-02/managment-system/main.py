from operations import (
    load_employees,
    add_employee,
    update_employee,
    delete_employee,
    search_employee,
    list_employees,
    filter_department,
    sort_employees,
    employee_statistics
)


def main():
    employees = load_employees()

    while True:
        print("\n================================")
        print("    EMPLOYEE MANAGEMENT SYSTEM")
        print("================================")
        print("1. Add Employee")
        print("2. Update Employee")
        print("3. Delete Employee")
        print("4. Search Employee")
        print("5. Display All Employees")
        print("6. Filter by Department")
        print("7. Sort Employees")
        print("8. Employee Statistics")
        print("9. Exit")

        choice = input("Enter your choice: ").strip()

        if choice == "1":
            add_employee(employees)

        elif choice == "2":
            update_employee(employees)

        elif choice == "3":
            delete_employee(employees)

        elif choice == "4":
            search_employee(employees)

        elif choice == "5":
            list_employees(employees)

        elif choice == "6":
            filter_department(employees)

        elif choice == "7":
            sort_employees(employees)

        elif choice == "8":
            employee_statistics(employees)

        elif choice == "9":
            print("Thank you for using the system!")
            break

        else:
            print("Invalid choice. Please try again.")


if __name__ == "__main__":
    main()