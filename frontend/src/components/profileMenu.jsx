import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ProfileMenu() {
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div
      style={{
        position: "relative",
      }}
    >
      <button
  onClick={() => setOpen(!open)}
  style={{
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "transparent",
    border: "none",
    cursor: "pointer",
  }}
>
  <div
    style={{
      width: "40px",
      height: "40px",
      borderRadius: "50%",
      background: "#171717",
      color: "white",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: "bold",
      fontSize: "18px",
    }}
  >
    {user?.email?.charAt(0).toUpperCase()}
  </div>

  <span
  style={{
    maxWidth: "180px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    color: document.body.classList.contains("dark")
      ? "white"
      : "black",
    fontWeight: "600",
  }}
>
  {user?.email}
</span>
</button>
      {open && (
        <div
          style={{
            position: "absolute",
            right: 0,
            top: "55px",
            background: "white",
            width: "200px",
            borderRadius: "12px",
            padding: "15px",
            boxShadow:
              "0 2px 15px rgba(0,0,0,0.2)",
            zIndex: 1000,
          }}
        >
          <p
            style={{
              cursor: "pointer",
              marginBottom: "10px",
            }}
          >
            ⚙️ Settings
          </p>

          <hr />

          <p
            onClick={logout}
            style={{
              color: "red",
              cursor: "pointer",
              marginTop: "10px",
            }}
          >
            🚪 Logout
          </p>
        </div>
      )}
    </div>
  );
}

export default ProfileMenu;