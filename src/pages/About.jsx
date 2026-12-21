import { useNavigate } from 'react-router-dom';

function About() {
    const navigate = useNavigate();

    return (
        <div>
            <h1>About Page</h1>
            <p>This application manages employee details.</p>

            <button onClick={() => navigate('/employees')}>
                View Employees
            </button>
        </div>
    );
}

export default About;