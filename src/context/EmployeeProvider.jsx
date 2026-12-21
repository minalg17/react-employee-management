import { useState } from 'react';
import EmployeeContext from './EmployeeContext.jsx';

function EmployeeProvider({ children }) {
    const [employeeName, setEmployeeName] = useState("Amit");

    return (
        <EmployeeContext.Provider
            value={{ employeeName, setEmployeeName }}
        >
            {children}
        </EmployeeContext.Provider>
    );
}

export default EmployeeProvider;