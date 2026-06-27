import { Link, useNavigate } from "react-router-dom";
import "../styles/Auth.css";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/dashboard");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Login</h1>

        <input className="auth-input" type="email" placeholder="Email" />

        <input className="auth-input" type="password" placeholder="Password" />

        <button className="auth-btn" onClick={handleLogin}>
          Login
        </button>

        <div className="auth-link">
          <Link to="/signup">Create Account</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
