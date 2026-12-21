import { Link, Outlet } from 'react-router-dom';

function MainLayout() {
    return (
        <div>
            <header>
                <h2>Employee Management System</h2>

                <nav>
                    <Link to="/dashboard">Dashboard</Link>
                    {" | "}
                    <Link to="/employees">Employees</Link>
                </nav>
            </header>

            <main>
                <Outlet />
            </main>

            <footer>
                <p>© 2026 Employee Management System</p>
            </footer>
        </div>
    );
}

export default MainLayout;