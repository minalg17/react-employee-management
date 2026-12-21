import { useContext } from 'react';
import EmployeeContext from '../context/EmployeeContext.jsx';

function ContextEmployeeDetails() {
    const { employeeName, setEmployeeName } =
        useContext(EmployeeContext);

    return (
        <div>
            <h2>Employee Details</h2>
            <p>Name: {employeeName}</p>

            <button onClick={() => setEmployeeName("Priya")}>
                Change Name
            </button>
        </div>
    );
}

export default ContextEmployeeDetails;