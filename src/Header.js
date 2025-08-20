import React from "react";
import Logo from "./Logo";
import SearchBar from "./SearchBar";
import DarkModeToggle from "./DarkModeToggle";
import CurrencyDropDown from "./CurrencyDropDown";
import LoginButton from "./LoginButton";
import CartButton from "./CartButton";

export default function Header() {
  return (
    <div
      style={{
        width: "100%",
        background: "linear-gradient(90deg, #18181b 0%, #a78bfa 100%)",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center", // <-- Add this line
        padding: "16px 32px",
        boxShadow: "0px 5px 13px rgba(0, 0, 0, 0.4)",
        fontSize: "18px"
      }}
    >
      <Logo />
      <SearchBar />
      <DarkModeToggle />
      <CurrencyDropDown />
      <LoginButton />
      <CartButton />
    </div>
  );
}