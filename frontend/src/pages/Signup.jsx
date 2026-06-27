import { Link, useNavigate } from "react-router-dom";
import "../styles/Auth.css";

function Signup() {
  const navigate = useNavigate();

  const handleSignup = () => {
    navigate("/dashboard");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Signup</h1>

        <input className="auth-input" type="text" placeholder="Name" />

        <input className="auth-input" type="email" placeholder="Email" />

        <input className="auth-input" type="password" placeholder="Password" />

        <button className="auth-btn" onClick={handleSignup}>
          Create Account
        </button>

        <div className="auth-link">
          <Link to="/">Already have an account?</Link>
        </div>
      </div>
    </div>
  );
}

export default Signup;
