import { useNavigate } from "react-router-dom";

function DashboardCards() {
  const navigate = useNavigate();

  return (
    <div className="cards">

      <div
        className="card"
        onClick={() => navigate("/courses")}
        style={{ cursor: "pointer" }}
      >
        📚 Courses
      </div>

      <div
        className="card"
        onClick={() => navigate("/placements")}
        style={{ cursor: "pointer" }}
      >
        💼 Placements
      </div>

      <div
        className="card"
        onClick={() => navigate("/recruiters")}
        style={{ cursor: "pointer" }}
      >
        🏢 Recruiters
      </div>

      <div
        className="card"
        onClick={() => navigate("/chat")}
        style={{ cursor: "pointer" }}
      >
        🎯 AI Assistant
      </div>

    </div>
  );
}

export default DashboardCards;