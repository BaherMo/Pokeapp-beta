import React, { useState } from "react";

export default function DarkModeToggle() {
  const [dark, setDark] = useState(false);

  const toggle = () => setDark(!dark);

  return (
    <button
      onClick={toggle}
      style={{
        marginLeft: "16px",
        border: "none",
        background: "white",
        borderRadius: "50%",
        width: "36px",
        height: "36px",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
      title="Toggle dark mode"
    >
      {dark ? "🌙" : "☀️"}
    </button>
  );
}