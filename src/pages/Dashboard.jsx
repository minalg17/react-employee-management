import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import Button from "../components/Button";

function Dashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  function handleClick() {
    alert("Reusable Button is working!");
  }

  return (
    <div>
      <h1>Employee Dashboard</h1>
      <p>Welcome! You are viewing the dashboard.</p>

      <Button text="Click Me" onClick={handleClick} />

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;
