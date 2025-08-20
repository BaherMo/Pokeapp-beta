import React from "react";

const bannerStyle = {
  width: "100%",
  background: "linear-gradient(90deg, #6dd5ed 0%, #a78bfa 100%)",
  color: "#fff",
  fontWeight: "bold",
  fontSize: "2rem",
  position: "relative",
  overflow: "hidden",
  height: "64px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const marqueeWrapperStyle = {
  width: "100%",
  overflow: "hidden",
  position: "relative",
  height: "64px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const marqueeStyle = {
  display: "inline-block",
  whiteSpace: "nowrap",
  animation: "marquee 40s linear infinite",
};

export default function ShippingBanner() {
  return (
    <div style={bannerStyle}>
      <div style={marqueeWrapperStyle}>
        <div style={marqueeStyle} className="shipping-marquee">
          <span style={{ marginRight: 60 }}>🌍 <b>WE SHIP WORLDWIDE!</b></span>
          <span style={{ marginRight: 60 }}>🚚 <b>FREE Shipping to the US Over $200*</b></span>
          <span style={{ marginRight: 60 }}>🌍 <b>WE SHIP WORLDWIDE!</b></span>
          <span style={{ marginRight: 60 }}>🚚 <b>FREE Shipping to the US Over $200*</b></span>
          {/* Duplicate for seamless loop */}
          <span style={{ marginRight: 60 }}>🌍 <b>WE SHIP WORLDWIDE!</b></span>
          <span style={{ marginRight: 60 }}>🚚 <b>FREE Shipping to the US Over $200*</b></span>
          <span style={{ marginRight: 60 }}>🌍 <b>WE SHIP WORLDWIDE!</b></span>
          <span style={{ marginRight: 60 }}>🚚 <b>FREE Shipping to the US Over $200*</b></span>
        </div>
        <Snow />
      </div>
    </div>
  );
}

function Snow() {
  return (
    <div className="snow-animation" style={{
      pointerEvents: "none",
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      zIndex: 2,
    }}>
      {[...Array(30)].map((_, i) => (
        <div key={i} className="snowflake" />
      ))}
    </div>
  );
}