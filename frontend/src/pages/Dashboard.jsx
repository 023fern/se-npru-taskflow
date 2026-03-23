import useAuthStore from "../store/authStore";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="dashboard-container">
      <header className="header">
        <h1>My Tasks</h1>
        <button
          onClick={handleLogout}
          className="btn-primary"
          style={{ width: "auto", background: "#ef4444" }}
        >
          Logout
        </button>
      </header>

      <div
        style={{ background: "white", padding: "20px", borderRadius: "12px" }}
      >
        <h3>ยินดีต้อนรับคุณ {user?.email}</h3>
        <p style={{ marginTop: "10px", color: "#666" }}>
          วันนี้คุณมีงานที่ต้องทำ 0 รายการ
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
