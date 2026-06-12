import { useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const newChat = () => {
  localStorage.setItem(
    "messages",
    JSON.stringify([])
  );

  window.location.reload();
};

  const history =
    JSON.parse(
      localStorage.getItem("messages")
    ) || [];

  return (
    <div className="sidebar">

      <div>

        <button
          className="new-chat-btn"
          onClick={newChat}
        >
          + New Chat
        </button>

        <input
          className="search-history"
          placeholder="Search"
        />

        <h3>Recents</h3>

        <div className="history">

          {history
            .filter(
              (msg) =>
                msg.type === "user"
            )
            .slice(-10)
            .reverse()
            .map((msg, index) => (
              <p key={index}>
                {msg.text.length > 25
                  ? msg.text.substring(
                      0,
                      25
                    ) + "..."
                  : msg.text}
              </p>
            ))}

        </div>

      </div>

      <div className="sidebar-bottom">

        <details>

          <summary
            style={{
              cursor: "pointer",
              color: "white",
            }}
          >
            👤 {user?.email}
          </summary>

          <div
            style={{
              marginTop: "10px",
            }}
          >

            <p
              style={{
                cursor: "pointer",
                color: "white",
              }}
            >
              ⚙️ Settings
            </p>

            <button
              className="logout-btn"
              onClick={logout}
            >
              🚪 Logout
            </button>

          </div>

        </details>

      </div>

    </div>
  );
}

export default Sidebar;