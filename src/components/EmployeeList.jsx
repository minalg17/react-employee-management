
import { useEffect, useState } from "react";

function EmployeeList() {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchEmployees() {
            try {
                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/users"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch employees");
                }

                const data = await response.json();
                setEmployees(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchEmployees();
    }, []);

    if (loading) return <p>Loading employees...</p>;

    if (error) return <p>{error}</p>;

    return (
        <div>
            <h2>Employee List</h2>
            {employees.map((employee) => (
                <p key={employee.id}>{employee.name}</p>
            ))}
        </div>
    );
}

export default EmployeeList;
