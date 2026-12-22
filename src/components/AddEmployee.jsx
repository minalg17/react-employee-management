
import { useState } from "react";

function AddEmployee() {
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            const response = await fetch(
                "https://jsonplaceholder.typicode.com/users",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ name }),
                }
            );

            if (!response.ok) {
                throw new Error("Failed to add employee");
            }

            setMessage("Employee added successfully!");
            setName("");
        } catch (error) {
            setMessage(error.message);
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>Add Employee</h2>

            <input
                placeholder="Employee name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
            />

            <button type="submit">Add Employee</button>

            {message && <p>{message}</p>}
        </form>
    );
}

export default AddEmployee;
