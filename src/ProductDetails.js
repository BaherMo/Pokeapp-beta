import React from "react";
import "./ProductDetails.css";
import mysteryBoxImg from "./3d18ae6ac2af1bef0af6cd822ac29238.png";

export default function ProductDetails() {
  return (
    <div className="product-details-container">
      <div className="product-images">
        <img
          src={mysteryBoxImg}
          alt="Pokemon Mystery Box"
          className="product-main-image"
        />
      </div>
      <div className="product-info">
        <h1>Pokémon Sealed Product + Mystery Boxes!</h1>
        <div className="product-reviews">
          <span className="stars">★★★★★</span>
          <span className="review-count">206 reviews</span>
        </div>
        <div className="product-price">
          <span className="price">LE 1,232.00</span>
        </div>
        <div className="product-tax-shipping">
          Taxes and <a href="#">shipping</a> calculated at checkout
        </div>
        <div className="product-purchase-options">
          <label className="custom-radio">
            <input type="radio" name="purchase" defaultChecked />
            <span className="radio-mark"></span>
            One-time purchase
          </label>
          <label className="custom-radio">
            <input type="radio" name="purchase" />
            <span className="radio-mark"></span>
            Sealed Product Mystery Box Subscription!
          </label>
        </div>
        <div className="product-size">
          <label htmlFor="size">SIZE:</label>
          <select id="size">
            <option>Extra Small Mystery Box</option>
            <option>Small Mystery Box</option>
            <option>Medium Mystery Box</option>
            <option>Large Mystery Box</option>
          </select>
        </div>
        <button className="add-to-cart-btn">ADD TO CART</button>
        <div className="payment-icons">
          <img src="https://img.icons8.com/color/48/000000/amex.png" alt="Amex" />
          <img src="https://img.icons8.com/color/48/000000/apple-pay.png" alt="Apple Pay" />
          <img src="https://img.icons8.com/color/48/000000/discover.png" alt="Discover" />
          <img src="https://img.icons8.com/color/48/000000/google-pay.png" alt="Google Pay" />
          <img src="https://img.icons8.com/color/48/000000/mastercard-logo.png" alt="Mastercard" />
          <img src="https://img.icons8.com/color/48/000000/paypal.png" alt="Paypal" />
          <img src="https://img.icons8.com/color/48/000000/shopify.png" alt="Shopify" />
          <img src="https://img.icons8.com/color/48/000000/visa.png" alt="Visa" />
        </div>
        <div className="product-review-box">
          <h3>Customer Review</h3>
          <p>
            ⭐⭐⭐⭐⭐ <br />
            "Absolutely loved the mystery box! Great value and awesome pulls. Highly recommend for any Pokémon fan."
          </p>
        </div>
      </div>
    </div>
  );
}