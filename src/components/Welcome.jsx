// function Welcome(props) {
//     return (
//         <div>
//             <h2>Welcome, {props.name}</h2>
//         </div>
//     );
// }

// export default Welcome;

function Employee({ name, age, salary }) {
    let isEligible = salary >= 30000;

    return (
        <div className="employee-card">
            <h2>Name: {name}</h2>
            <p>Age: {age}</p>
            <p>Salary: ₹{salary}</p>

            {isEligible ? (
                <p>Eligible for bonus</p>
            ) : (
                <p>Not eligible for bonus</p>
            )}
        </div>
    );
}

export default Employee;