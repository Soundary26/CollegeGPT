import Sidebar from "../components/Sidebar";
import ChatBox from "../components/ChatBox";
import DashboardCards from "../components/DashboardCards";

function Dashboard() {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-content">

        <div className="top-bar">

          <button
            onClick={() =>
              document.body.classList.toggle("dark")
            }
          >
            🌙
          </button>

        </div>

        <h1>CollegeGPT 🎓</h1>

        <DashboardCards />

        <ChatBox />

      </div>
    </div>
  );
}

export default Dashboard;