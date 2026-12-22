
import { useState } from "react";

function UpdateEmployee() {
    const [message, setMessage] = useState("");

    async function handleUpdate() {
        try {
            const response = await fetch(
                "https://jsonplaceholder.typicode.com/users/1",
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        name: "Rahul Updated",
                    }),
                }
            );

            if (!response.ok) {
                throw new Error("Failed to update employee");
            }

            setMessage("Employee updated successfully!");
        } catch (error) {
            setMessage(error.message);
        }
    }

    return (
        <div>
            <h2>Update Employee</h2>

            <button onClick={handleUpdate}>
                Update Employee
            </button>

            {message && <p>{message}</p>}
        </div>
    );
}

export default UpdateEmployee;
