import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5001/api/auth/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      navigate("/dashboard");
    } catch (error) {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <div
          style={{
            textAlign: "center",
            marginBottom: "30px",
          }}
        >
          <h1>🎓 CollegeGPT</h1>

          <p
            style={{
              color: "#666",
            }}
          >
            Welcome back
          </p>
        </div>

        <form onSubmit={loginUser}>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <button type="submit">
            Login
          </button>

          <div
            style={{
              textAlign: "center",
              marginTop: "20px",
            }}
          >
            <span>
              Don't have an account?
            </span>

            <Link
              to="/register"
              style={{
                marginLeft: "5px",
              }}
            >
              Register
            </Link>
          </div>

        </form>
      </div>
    </div>
  );
}

export default Login;