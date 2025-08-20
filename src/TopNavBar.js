import React from "react";

const links = [
  { label: "NEW IN STOCK", href: "#" },
  { label: "Card Catalog", href: "#" },
  { label: "Sealed Product (In Stock)", href: "#" },
  { label: "Card Supplies & More", href: "#" },
  { label: "Mystery BOXES", href: "#" },
  { label: "Preorders – Reserve Now!", href: "#" },
  { label: "CLEARANCE SALES", href: "#" },
  { label: "About Us & Contact", href: "#" },
  { label: "News", href: "#" },
];

export default function TopNavBar() {
  return (
    <div
      style={{
        width: "100%",
        background: "#222",
        color: "#a78bfa",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "16px",
        padding: "8px 0",
        letterSpacing: "2px",
        fontWeight: 600,
        gap: "24px",
      }}
    >
      {links.map(link => (
        <a
          key={link.label}
          href={link.href}
          style={{
            color: "#a78bfa",
            textDecoration: "none",
            margin: "0 8px",
            transition: "color 0.2s",
          }}
          onMouseOver={e => (e.target.style.color = "#fff")}
          onMouseOut={e => (e.target.style.color = "#a78bfa")}
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}