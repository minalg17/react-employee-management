import { useContext } from 'react';
import EmployeeContext from '../context/EmployeeContext.jsx';

function EmployeeWelcome() {
    const { employeeName } = useContext(EmployeeContext);

    return (
        <h2>Welcome, {employeeName}!</h2>
    );
}

export default EmployeeWelcome;