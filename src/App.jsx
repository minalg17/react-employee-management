// import { useState } from "react";
// import "./App.css";

// function App() {
//   const [employees, setEmployees] = useState([
//     { id: 1, name: "Amit", salary: 30000 },
//     { id: 2, name: "Priya", salary: 45000 },
//   ]);

//   const [name, setName] = useState("");
//   const [salary, setSalary] = useState("");

//   function addEmployee() {
//     if (name.trim() === "" || salary === "") {
//       alert("Please enter all details");
//       return;
//     }

//     const newEmployee = {
//       id: Date.now(),
//       name: name,
//       salary: Number(salary),
//     };

//     setEmployees([...employees, newEmployee]);

//     setName("");
//     setSalary("");
//   }

//   function deleteEmployee(id) {
//     setEmployees(employees.filter((emp) => emp.id !== id));
//   }

//   return (
//     <div>
//       <h1>Employee Management System</h1>

//       <div className="employee-form">
//         <input
//           type="text"
//           placeholder="Employee Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//         />

//         <input
//           type="number"
//           placeholder="Salary"
//           value={salary}
//           onChange={(e) => setSalary(e.target.value)}
//         />

//         <button onClick={addEmployee}>Add Employee</button>
//       </div>

//       <h2>Employee List</h2>

//       {employees.map((emp) => (
//         <div className="employee-card" key={emp.id}>
//           <h3>{emp.name}</h3>
//           <p>Salary: ₹{emp.salary}</p>

//           <button className="delete-btn" onClick={() => deleteEmployee(emp.id)}>
//             Delete
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default App;

//using useEffect and useState

// import { useState, useEffect } from "react";

// function App() {
//   const [employees, setEmployees] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     async function getEmployees() {
//       try {
//         const response = await fetch(
//           "https://jsonplaceholder.typicode.com/users",
//         );

//         if (!response.ok) {
//           throw new Error("Failed to fetch employees");
//         }

//         const data = await response.json();

//         setEmployees(data);
//       } catch (error) {
//         setError(error.message);
//       } finally {
//         setLoading(false);
//       }
//     }

//     getEmployees();
//   }, []);

//   if (loading) {
//     return <h2>Loading employees...</h2>;
//   }

//   if (error) {
//     return <h2>{error}</h2>;
//   }
//   return (
//     <div>
//       <h1>Employee List</h1>

//       {employees.map((employee) => (
//         <div key={employee.id}>
//           <h3>{employee.name}</h3>
//           <p>{employee.email}</p>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default App;

//using useRef
// import { useRef } from 'react';

// function App() {
//     const inputRef = useRef(null);

//     function focusInput() {
//         inputRef.current.focus();
//     }

//     return (
//         <div>
//             <input ref={inputRef} placeholder="Enter your name" />
//             <button onClick={focusInput}>Focus Input</button>
//         </div>
//     );
// }

// export default App;

// //using react routing
// import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

// import Home from './pages/Home.jsx';
// import About from './pages/About.jsx';
// import Employees from './pages/Employees.jsx';
// import EmployeeDetails from './pages/EmployeeDetails.jsx';

// function App() {
//     return (
//         <BrowserRouter>
//             <div>
//                 <h1>My React Application</h1>

//                 <nav>
//                     <Link to="/">Home</Link>
//                     {" | "}
//                     <Link to="/about">About</Link>
//                     {" | "}
//                     <Link to="/employees">Employees</Link>
//                 </nav>

//                 <Routes>
//                     <Route path="/" element={<Home />} />
//                     <Route path="/about" element={<About />} />
//                     <Route path="/employees" element={<Employees />} />
//                     <Route path="/employees/:id" element={<EmployeeDetails />} />
//                 </Routes>
//             </div>
//         </BrowserRouter>
//     );
// }

// export default App;

//using react forms
// import { useState } from "react";

// function App() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [age, setAge] = useState("");
//   const [employees, setEmployees] = useState([]);
//   const [editingId, setEditingId] = useState(null);
//   const [search, setSearch] = useState("");

//   function handleSubmit(e) {
//     e.preventDefault();

//     if (name.trim() === "" || email.trim() === "" || age === "") {
//       alert("Please fill all fields!");
//       return;
//     }

//     if (Number(age) <= 0) {
//       alert("Please enter a valid age!");
//       return;
//     }

//     if (editingId !== null) {
//       setEmployees(
//         employees.map((employee) =>
//           employee.id === editingId
//             ? { ...employee, name, email, age }
//             : employee,
//         ),
//       );

//       setEditingId(null);
//     } else {
//       setEmployees([
//         ...employees,
//         {
//           id: Date.now(),
//           name,
//           email,
//           age,
//         },
//       ]);
//     }

//     resetForm();
//   }

//   function deleteEmployee(id) {
//     setEmployees(employees.filter((employee) => employee.id !== id));
//   }

//   function editEmployee(employee) {
//     setName(employee.name);
//     setEmail(employee.email);
//     setAge(employee.age);
//     setEditingId(employee.id);
//   }

//   function resetForm() {
//     setName("");
//     setEmail("");
//     setAge("");
//     setEditingId(null);
//   }

//   return (
//     <div>
//       <h1>Employee Registration</h1>

//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           placeholder="Enter Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//         />

//         <br />
//         <br />

//         <input
//           type="email"
//           placeholder="Enter Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />

//         <br />
//         <br />

//         <input
//           type="number"
//           placeholder="Enter Age"
//           value={age}
//           onChange={(e) => setAge(e.target.value)}
//         />

//         <br />
//         <br />

//         <button type="submit">
//           {editingId !== null ? "Update Employee" : "Add Employee"}
//         </button>
//         {editingId !== null && (
//           <button type="button" onClick={resetForm}>
//             Cancel
//           </button>
//         )}

//         <input
//           type="text"
//           placeholder="Search employee by name"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//       </form>
//       <h2>Total Employees: {employees.length}</h2>
//       {employees
//         .filter((employee) =>
//           employee.name.toLowerCase().includes(search.toLowerCase()),
//         )
//         .map((employee) => (
//           <div key={employee.id}>
//             <h3>{employee.name}</h3>
//             <p>Email: {employee.email}</p>
//             <p>Age: {employee.age}</p>

//             <button onClick={() => editEmployee(employee)}>Edit</button>

//             <button onClick={() => deleteEmployee(employee.id)}>Delete</button>

//             <hr />
//           </div>
//         ))}
//     </div>
//   );
// }

// export default App;

// //using context API
// import EmployeeProvider from './context/EmployeeProvider.jsx';
// import ContextEmployeeDetails from './components/ContextEmployeeDetails.jsx';
// import EmployeeWelcome from './components/EmployeeWelcome.jsx';

// function App() {
//     return (
//         <EmployeeProvider>
//             <div>
//                 <h1>React Context API Example</h1>

//                 <EmployeeWelcome />
//                 <ContextEmployeeDetails />
//             </div>
//         </EmployeeProvider>
//     );
// }

// export default App;

//using useReducer

// import { useReducer } from "react";

// function reducer(state, action) {
//   switch (action.type) {
//     case "INCREMENT":
//       return state + 1;

//     case "DECREMENT":
//       return state - 1;

//     case "RESET":
//       return 0;

//     default:
//       return state;
//   }
// }

// function App() {
//   const [count, dispatch] = useReducer(reducer, 0);

//   return (
//     <div>
//       <h1>Counter: {count}</h1>

//       <button onClick={() => dispatch({ type: "INCREMENT" })}>Increase</button>

//       <button onClick={() => dispatch({ type: "DECREMENT" })}>Decrease</button>

//       <button onClick={() => dispatch({ type: "RESET" })}>Reset</button>
//     </div>
//   );
// }

// export default App;

// using useReducer for Emoployee details

// import { useReducer, useState } from "react";

// const initialState = [
//   { id: 1, name: "Amit" },
//   { id: 2, name: "Priya" },
// ];

// function employeeReducer(state, action) {
//   switch (action.type) {
//     case "ADD_EMPLOYEE":
//       return [...state, action.payload];

//     case "DELETE_EMPLOYEE":
//       return state.filter((employee) => employee.id !== action.payload);

//     default:
//       return state;
//   }
// }

// function App() {
//   const [employees, dispatch] = useReducer(employeeReducer, initialState);

//   const [name, setName] = useState("");

//   function addEmployee() {
//     if (name.trim() === "") {
//       alert("Please enter employee name");
//       return;
//     }

//     dispatch({
//       type: "ADD_EMPLOYEE",
//       payload: {
//         id: Date.now(),
//         name: name,
//       },
//     });

//     setName("");
//   }

//   return (
//     <div>
//       <h1>Employee Management</h1>

//       <input
//         type="text"
//         placeholder="Enter employee name"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//       />

//       <button onClick={addEmployee}>Add Employee</button>

//       {employees.map((employee) => (
//         <div key={employee.id}>
//           <h3>{employee.name}</h3>

//           <button
//             onClick={() =>
//               dispatch({
//                 type: "DELETE_EMPLOYEE",
//                 payload: employee.id,
//               })
//             }
//           >
//             Delete
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default App;

//using custom hooks for counter

// import useCounter from './hooks/useCounter.js';

// function App() {
//     const { count, increment, decrement } = useCounter();

//     return (
//         <div>
//             <h1>Custom Hook Counter</h1>

//             <h2>Count: {count}</h2>

//             <button onClick={increment}>
//                 Increase
//             </button>

//             <button onClick={decrement}>
//                 Decrease
//             </button>
//         </div>
//     );
// }

// export default App;

//using custom hooks for toggle password

// import { useState } from 'react';
// import useToggle from './hooks/useToggle.js';

// function App() {
//     const [password, setPassword] = useState("");

//     const { isVisible, toggle } = useToggle();

//     return (
//         <div>
//             <h1>Password Visibility</h1>

//             <input
//                 type={isVisible ? "text" : "password"}
//                 placeholder="Enter password"
//                 value={password}
//                 onChange={e => setPassword(e.target.value)}
//             />

//             <button onClick={toggle}>
//                 {isVisible ? "Hide Password" : "Show Password"}
//             </button>
//         </div>
//     );
// }

// export default App;

//using usMemo()

// import { useMemo, useState } from "react";

// function App() {
//   const [number, setNumber] = useState(5);
//   const [name, setName] = useState("Meenal");

//   const squared = useMemo(() => {
//     console.log("Calculating...");
//     return number * number;
//   }, [number]);

//   return (
//     <div>
//       <h1>Number: {number}</h1>
//       <h2>Square: {squared}</h2>

//       <button onClick={() => setNumber(number + 1)}>Increase</button>

//       <button onClick={() => setName("Priya")}>Change Name</button>

//       <h2>Name: {name}</h2>
//     </div>
//   );
// }

// export default App;

// using useMemo to calculate the total salary of employees

// import { useMemo, useState } from 'react';

// function App() {
//     const [employees, setEmployees] = useState([
//         { id: 1, name: "Amit", salary: 30000 },
//         { id: 2, name: "Priya", salary: 45000 },
//         { id: 3, name: "Rahul", salary: 35000 }
//     ]);

//     const [name, setName] = useState("Meenal");

//     const totalSalary = useMemo(() => {
//         console.log("Calculating total salary...");

//         return employees.reduce(
//             (total, employee) => total + employee.salary,
//             0
//         );
//     }, [employees]);

//     return (
//         <div>
//             <h1>Employee Dashboard</h1>

//             <h2>Total Salary: ₹{totalSalary}</h2>

//             <h3>Name: {name}</h3>

//             <button onClick={() => setName("Priya")}>
//                 Change Name
//             </button>

//             <button onClick={() => setEmployees([
//                 ...employees,
//                 { id: 4, name: "Neha", salary: 40000 }
//             ])}>
//                 Add Employee
//             </button>
//         </div>
//     );
// }

// export default App;

//using useCallback

// import { useState, useCallback } from 'react';

// function App() {
//     const [count, setCount] = useState(0);

//     const handleClick = useCallback(() => {
//         console.log("Button clicked!");
//     }, []);

//     return (
//         <div>
//             <h1>Count: {count}</h1>

//             <button onClick={() => setCount(count + 1)}>
//                 Increase Count
//             </button>

//             <button onClick={handleClick}>
//                 Click Me
//             </button>
//         </div>
//     );
// }

// export default App;

//using useCallback() and memo() for employee Dashboard
//To keep function references stable and help prevent unnecessary child renders.

// import { useState, useCallback } from 'react';
// import EmployeeButton from './components/EmployeeButton.jsx';

// function App() {
//     const [count, setCount] = useState(0);
//     const [employees, setEmployees] = useState([]);

//     const addEmployee = useCallback(() => {
//         setEmployees(previous => [
//             ...previous,
//             {
//                 id: Date.now(),
//                 name: "Rahul"
//             }
//         ]);
//     }, []);

//     return (
//         <div>
//             <h1>Employee Dashboard</h1>

//             <h2>Count: {count}</h2>

//             <button onClick={() => setCount(count + 1)}>
//                 Increase Count
//             </button>

//             <EmployeeButton onAdd={addEmployee} />

//             <h2>Employee List</h2>

//             {employees.map(employee => (
//                 <p key={employee.id}>{employee.name}</p>
//             ))}
//         </div>
//     );
// }

// export default App;

// import { useState, useMemo, memo } from "react";

// const EmployeeDetails = memo(function EmployeeDetails({ employee }) {
//     console.log("EmployeeDetails rendered");

//     return (
//         <div>
//             <h2>Employee Details</h2>
//             <p>Name: {employee.name}</p>
//         </div>
//     );
// });

// function App() {
//   const [count, setCount] = useState(0);
//   const employee = useMemo(() => {
//     return { name: "Amit" };
//   }, []);

//   return (
//     <div>
//       <h1>Performance Example</h1>

//       <h2>Count: {count}</h2>

//       <button onClick={() => setCount(count + 1)}>Increase Count</button>

//       <EmployeeDetails employee={employee} />
//     </div>
//   );
// }

// export default App;

//using axios to make http requests to api
import { lazy, Suspense } from "react";
import Login from "./components/Login";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import MainLayout from "./layouts/MainLayout";
import ErrorBoundary from "./components/ErrorBoundary";
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Employees = lazy(() => import("./pages/Employees"));

function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Suspense fallback={<h2>Loading page....</h2>}>
          <Routes>
            <Route path="/login" element={<Login />} />

            <Route
              element={
                <ProtectedRoute>
                  <MainLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/dashboard" element={<Dashboard />} />

              <Route path="/employees" element={<Employees />} />
            </Route>

            <Route path="*" element={<Login />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </BrowserRouter>
  );
}

export default App;
