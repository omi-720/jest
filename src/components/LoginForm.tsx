import React, { useState } from "react";

const LoginForm: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [welcomeEmail, setWelcomeEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      setIsLoggedIn(true);
      setWelcomeEmail(email);
    }
  };

  const handleReset = () => {
    setIsLoggedIn(false);
    setWelcomeEmail("");
    setEmail("");
    setPassword("");
  };

  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid #ccc",
        margin: "20px",
        borderRadius: "8px",
      }}
    >
      <h2>Login Form App</h2>

      {!isLoggedIn ? (
        <form onSubmit={handleSubmit} data-testid="login-form">
          <div style={{ marginBottom: "15px" }}>
            <label
              htmlFor="email"
              style={{ display: "block", marginBottom: "5px" }}
            >
              Email:
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              data-testid="email-input"
              style={{ padding: "8px", width: "200px", fontSize: "16px" }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label
              htmlFor="password"
              style={{ display: "block", marginBottom: "5px" }}
            >
              Password:
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              data-testid="password-input"
              style={{ padding: "8px", width: "200px", fontSize: "16px" }}
            />
          </div>

          <button
            type="submit"
            data-testid="login-button"
            style={{
              padding: "10px 20px",
              fontSize: "16px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Login
          </button>
        </form>
      ) : (
        <div data-testid="welcome-message">
          <h3>Welcome, {welcomeEmail}!</h3>
          <button
            onClick={handleReset}
            data-testid="logout-button"
            style={{
              padding: "8px 16px",
              fontSize: "14px",
              backgroundColor: "#6c757d",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default LoginForm;
