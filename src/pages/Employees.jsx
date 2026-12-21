import { useEffect, useState } from "react";
import api from "../api/axiosInstance";
import { getEmployees } from "../api/employeeService";

function Employees() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [salary, setSalary] = useState("");
  const [message, setMessage] = useState("");

  function fetchUsers() {
    setLoading(true);
    setError("");

    getEmployees()
      .then((response) => {
        setUsers(response.data);
      })
      .catch((error) => {
        setError("Failed to fetch users");
      })
      .finally(() => {
        setLoading(false);
      });
  }

  async function addEmployee() {
    if (name.trim() === "" || salary === "") {
      setMessage("Please enter employee name and salary!");
      return;
    }

    if (Number(salary) <= 0) {
      setMessage("Please enter a valid salary!");
      return;
    }

    try {
      const response = await api.post("/users", {
        name: name,
        salary: Number(salary),
      });

      setMessage("Employee added successfully!");

      setUsers((previousUsers) => [...previousUsers, response.data]);

      setName("");
      setSalary("");
    } catch (error) {
      setMessage("Failed to add employee");
    }
  }

  async function updateEmployee(id) {
    console.log("Updating employee ID:", id);
    try {
      const response = await api.put(`/users/${id}`, {
        name: "Rahul Updated",
        email: "rahul@example.com",
      });

      setUsers((previousUsers) =>
        previousUsers.map((user) =>
          user.id === id ? { ...user, ...response.data } : user,
        ),
      );

      setMessage("Employee updated successfully!");
    } catch (error) {
      setMessage("Failed to update employee");
      console.log("Update error:", error);
    }
  }

  async function deleteEmployee(id) {
    try {
      await api.delete(`/users/${id}`);

      setUsers((previousUsers) =>
        previousUsers.filter((user) => user.id !== id),
      );

      setMessage("Employee deleted successfully!");
    } catch (error) {
      setMessage("Failed to delete employee");
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div>
      <h1>Employee List</h1>

      <h2>Add New Employee</h2>

      <input
        type="text"
        placeholder="Enter employee name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter salary"
        value={salary}
        onChange={(e) => setSalary(e.target.value)}
      />

      <button onClick={addEmployee}>Add Employee</button>

      {message && <p>{message}</p>}

      <button onClick={fetchUsers}>Refresh Users</button>

      {loading && <p>Loading users...</p>}
      {error && <p>{error}</p>}

      {!loading &&
        !error &&
        users.map((user) => (
          <div key={user.id}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>

            <button onClick={() => updateEmployee(user.id)}>
              Update Employee
            </button>

            <button onClick={() => deleteEmployee(user.id)}>
              Delete Employee
            </button>
          </div>
        ))}
    </div>
  );
}

export default Employees;
