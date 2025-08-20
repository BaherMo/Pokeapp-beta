import React from "react";

export default function SearchBar() {
  return (
    <input
      type="text"
      placeholder="Type to search..."
      style={{
        flex: 1, // Makes the search bar expand to fill space
        minWidth: "400px",
        maxWidth: "900px",
        padding: "10px 16px",
        borderRadius: "24px",
        border: "none",
        fontSize: "1rem",
        outline: "none",
        marginLeft: "32px",
        background: "linear-gradient(90deg, #8c63d3ff 0%, #d5bdd7ff 100%)"
      }}
    />
  );
}