import csv
import json
from pathlib import Path

BASE_DIR = Path(__file__).parent
CSV_FILE = BASE_DIR / "employees.csv"
JSON_FILE = BASE_DIR / "employees.json"


def read_csv():
    employees = []

    with open(CSV_FILE, "r", newline="") as file:
        reader = csv.DictReader(file)

        for row in reader:
            row["salary"] = float(row["salary"])
            employees.append(row)

    return employees


def analyze_employees(employees):
    if not employees:
        print("No employee records found.")
        return

    salaries = [emp["salary"] for emp in employees]

    print("\n===== EMPLOYEE DATA ANALYSIS =====")
    print("Total Employees:", len(employees))
    print("Highest Salary:", max(salaries))
    print("Lowest Salary:", min(salaries))
    print("Average Salary:", sum(salaries) / len(salaries))

    print("\n===== DEPARTMENT-WISE COUNT =====")

    departments = {}

    for emp in employees:
        department = emp["department"]
        departments[department] = departments.get(department, 0) + 1

    for department, count in departments.items():
        print(department, ":", count)


def save_json(employees):
    with open(JSON_FILE, "w") as file:
        json.dump(employees, file, indent=4)

    print("\nData successfully saved to employees.json")


def main():
    employees = read_csv()
    analyze_employees(employees)
    save_json(employees)


if __name__ == "__main__":
    main()