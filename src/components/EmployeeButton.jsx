import { memo } from 'react';

function EmployeeButton({ onAdd }) {
    console.log("EmployeeButton rendered");

    return (
        <button onClick={onAdd}>
            Add Employee
        </button>
    );
}

export default memo(EmployeeButton);