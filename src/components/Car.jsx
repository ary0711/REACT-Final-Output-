import { useState } from "react";

export default function Car({ onLogin }) {
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    onLogin(); // simulate login success
  };

  const handleSignUpSubmit = (e) => {
    e.preventDefault();
    onLogin(); // simulate sign-up success
  };

  const formStyle = {
    backgroundColor: "#e0f0ff", // light bluish background
    border: "1px solid #90c0ff",
    padding: "12px",
    borderRadius: "8px",
    marginBottom: "12px",
    fontSize: "14px",
    width: "250px"
  };

  const inputStyle = {
    display: "block",
    margin: "6px 0",
    padding: "6px",
    width: "100%",
    fontSize: "14px",
    border: "1px solid #90c0ff",
    borderRadius: "4px"
  };

  const buttonStyle = {
    marginTop: "6px",
    padding: "6px 12px",
    fontSize: "14px",
    cursor: "pointer",
    backgroundColor: "#90c0ff",
    border: "none",
    borderRadius: "4px",
    color: "white"
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: "20px" }}>
      <h1 style={{ fontSize: "18px", marginBottom: "20px" }}>This is a Car Component</h1>

      {/* Login Form */}
      <form style={formStyle} onSubmit={handleLoginSubmit}>
        <h2 style={{ fontSize: "16px", marginBottom: "8px" }}>Login</h2>
        <input style={inputStyle} type="email" placeholder="Email" required />
        <input style={inputStyle} type="password" placeholder="Password" required />
        <button style={buttonStyle} type="submit">Login</button>
      </form>

      {/* Sign Up Form */}
      <form style={formStyle} onSubmit={handleSignUpSubmit}>
        <h2 style={{ fontSize: "16px", marginBottom: "8px" }}>Sign Up</h2>
        <input style={inputStyle} type="text" placeholder="Full Name" required />
        <input style={inputStyle} type="email" placeholder="Email" required />
        <input style={inputStyle} type="password" placeholder="Password" required />
        <input style={inputStyle} type="password" placeholder="Confirm Password" required />
        <button style={buttonStyle} type="submit">Sign Up</button>
      </form>
    </div>
  );
}
