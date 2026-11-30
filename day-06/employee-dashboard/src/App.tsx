import { useEffect, useState } from "react";
import "./App.css";

interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  salary: number;
}

interface ApiUser {
  id: number;
  name: string;
  email: string;
}

function App() {
  const [employees, setEmployees] = useState<Employee[]>([
    { id: 1, name: "Aditi Shrikhande", email: "aditi@gmail.com", department: "IT", salary: 35000 },
    { id: 2, name: "Rahul Sharma", email: "rahul@gmail.com", department: "HR", salary: 30000 },
    { id: 3, name: "Priya Patil", email: "priya@gmail.com", department: "Finance", salary: 40000 },
    { id: 4, name: "Amit Joshi", email: "amit@gmail.com", department: "IT", salary: 45000 }
  ]);

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");
  const [selected, setSelected] = useState<Employee | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "IT",
    salary: ""
  });

  // Fetch employee data from API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(response => {
        if (!response.ok) {
          throw new Error("API request failed");
        }
        return response.json();
      })
      .then((users: ApiUser[]) => {
        const apiEmployees: Employee[] = users.slice(0, 3).map(user => ({
          id: user.id + 100,
          name: user.name,
          email: user.email,
          department: "IT",
          salary: 35000
        }));

        setEmployees(previous => {
          const existingIds = new Set(previous.map(emp => emp.id));

          const newEmployees = apiEmployees.filter(
            emp => !existingIds.has(emp.id)
          );

          return [...previous, ...newEmployees];
        });
      })
      .catch(error => {
        console.error("API Error:", error);
      });
  }, []);

  const departments = ["All", "IT", "HR", "Finance", "Marketing"];

  // Search, filter and sort employees
  const filteredEmployees = employees
    .filter(employee =>
      employee.name.toLowerCase().includes(search.toLowerCase()) ||
      employee.email.toLowerCase().includes(search.toLowerCase())
    )
    .filter(employee =>
      department === "All" || employee.department === department
    )
    .sort((a, b) => {
      if (sortOrder === "low") return a.salary - b.salary;
      if (sortOrder === "high") return b.salary - a.salary;
      return a.id - b.id;
    });

  // Dashboard statistics
  const averageSalary = employees.length
    ? employees.reduce((total, emp) => total + emp.salary, 0) / employees.length
    : 0;

  const totalDepartments = new Set(
    employees.map(emp => emp.department)
  ).size;

  // Add or update employee
  const addEmployee = () => {
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !/^\S+@\S+\.\S+$/.test(form.email) ||
      !form.salary.trim() ||
      !Number.isFinite(Number(form.salary)) ||
      Number(form.salary) <= 0
    ) {
      alert("Please enter valid employee details.");
      return;
    }

    if (editingId !== null) {
      setEmployees(previous =>
        previous.map(emp =>
          emp.id === editingId
            ? { ...emp, ...form, salary: Number(form.salary) }
            : emp
        )
      );
    } else {
      const newEmployee: Employee = {
        id: Date.now(),
        name: form.name.trim(),
        email: form.email.trim(),
        department: form.department,
        salary: Number(form.salary)
      };

      setEmployees(previous => [...previous, newEmployee]);
    }

    setForm({
      name: "",
      email: "",
      department: "IT",
      salary: ""
    });

    setEditingId(null);
    setShowForm(false);
  };

  // Edit employee
  const editEmployee = (employee: Employee) => {
    setForm({
      name: employee.name,
      email: employee.email,
      department: employee.department,
      salary: String(employee.salary)
    });

    setEditingId(employee.id);
    setShowForm(true);
  };

  // Delete employee
  const deleteEmployee = (id: number) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      setEmployees(previous =>
        previous.filter(employee => employee.id !== id)
      );
    }
  };

  // Reset form
  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm({
      name: "",
      email: "",
      department: "IT",
      salary: ""
    });
  };

  return (
    <div className="app">

      <header className="header">
        <div>
          <h1>Employee Management</h1>
          <p>Manage your team in one place</p>
        </div>

        <button
          className="add-btn"
          onClick={() => {
            setEditingId(null);
            setForm({
              name: "",
              email: "",
              department: "IT",
              salary: ""
            });
            setShowForm(true);
          }}
        >
          + Add Employee
        </button>
      </header>

      {/* Dashboard statistics */}
      <section className="stats">
        <div className="stat-card">
          <h3>Total Employees</h3>
          <h2>{employees.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Average Salary</h3>
          <h2>
            ₹{Math.round(averageSalary).toLocaleString("en-IN")}
          </h2>
        </div>

        <div className="stat-card">
          <h3>Departments</h3>
          <h2>{totalDepartments}</h2>
        </div>
      </section>

      {/* Employee directory */}
      <section className="employee-section">
        <h2>Employee Directory</h2>

        <div className="filters">
          <input
            type="text"
            placeholder="Search employees..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select
            value={department}
            onChange={e => setDepartment(e.target.value)}
          >
            {departments.map(dep => (
              <option key={dep} value={dep}>
                {dep}
              </option>
            ))}
          </select>

          <select
            value={sortOrder}
            onChange={e => setSortOrder(e.target.value)}
          >
            <option value="default">Default Order</option>
            <option value="low">Salary: Low to High</option>
            <option value="high">Salary: High to Low</option>
          </select>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Salary</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.map(employee => (
                <tr key={employee.id}>
                  <td>{employee.name}</td>
                  <td>{employee.email}</td>
                  <td>{employee.department}</td>
                  <td>
                    ₹{employee.salary.toLocaleString("en-IN")}
                  </td>

                  <td className="actions">
                    <button onClick={() => setSelected(employee)}>
                      View
                    </button>

                    <button onClick={() => editEmployee(employee)}>
                      Edit
                    </button>

                    <button
                      className="delete"
                      onClick={() => deleteEmployee(employee.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan={5}>No employees found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Add and edit employee form */}
      {showForm && (
        <div className="modal">
          <div className="modal-content">
            <h2>
              {editingId !== null ? "Edit Employee" : "Add Employee"}
            </h2>

            <input
              placeholder="Employee Name"
              value={form.name}
              onChange={e =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <input
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={e =>
                setForm({ ...form, email: e.target.value })
              }
            />

            <select
              value={form.department}
              onChange={e =>
                setForm({ ...form, department: e.target.value })
              }
            >
              {departments
                .filter(dep => dep !== "All")
                .map(dep => (
                  <option key={dep} value={dep}>
                    {dep}
                  </option>
                ))}
            </select>

            <input
              type="number"
              min="1"
              placeholder="Monthly Salary"
              value={form.salary}
              onChange={e =>
                setForm({ ...form, salary: e.target.value })
              }
            />

            <button className="add-btn" onClick={addEmployee}>
              Save Employee
            </button>

            <button className="cancel-btn" onClick={closeForm}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Employee details */}
      {selected && (
        <div className="modal">
          <div className="modal-content">
            <h2>Employee Details</h2>

            <p><b>ID:</b> {selected.id}</p>
            <p><b>Name:</b> {selected.name}</p>
            <p><b>Email:</b> {selected.email}</p>
            <p><b>Department:</b> {selected.department}</p>
            <p>
              <b>Salary:</b> ₹{selected.salary.toLocaleString("en-IN")}
            </p>

            <button
              className="cancel-btn"
              onClick={() => setSelected(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;