import React from "react";

export default function LoginButton() {
  return (
    <button
      style={{
        marginLeft: "16px",
        background: "none",
        border: "none",
        color: "#222",
        fontSize: "1rem",
        cursor: "pointer",
        display: "flex",
        alignItems: "center"
      }}
    >
      <span style={{ marginRight: "6px" }}>👤</span> Login
    </button>
  );
}