
import { useState } from "react";

function DeleteEmployee() {
    const [message, setMessage] = useState("");

    async function handleDelete() {
        try {
            const response = await fetch(
                "https://jsonplaceholder.typicode.com/users/1",
                {
                    method: "DELETE",
                }
            );

            if (!response.ok) {
                throw new Error("Failed to delete employee");
            }

            setMessage("Employee deleted successfully!");
        } catch (error) {
            setMessage(error.message);
        }
    }

    return (
        <div>
            <h2>Delete Employee</h2>

            <button onClick={handleDelete}>
                Delete Employee
            </button>

            {message && <p>{message}</p>}
        </div>
    );
}

export default DeleteEmployee;
