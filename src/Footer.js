import React from "react";
import { FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer-main">
      <div className="footer-content">
        <div className="footer-columns">
          <div>
            <h3 className="footer-title quick">Quick links</h3>
            <ul>
              <li>Home page</li>
              <li>News</li>
              <li>Sell Us Your Cards</li>
              <li>Follow Our Streamer Friends!</li>
              <li>Giveaway!</li>
              <li>Wholesale Inquiry</li>
              <li>Create an Account</li>
            </ul>
          </div>
          <div>
            <h3 className="footer-title">About Us & Policies</h3>
            <ul>
              <li>About Us & Contact</li>
              <li>Reviews</li>
              <li>How to Trade In</li>
              <li>Privacy Policy</li>
              <li>Shipping Policy</li>
              <li>Pre-Order Policy</li>
              <li>Subscription & Cancellation Policy</li>
              <li>Refund Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>
          <div>
            <h3 className="footer-title">Our mission</h3>
            <p>
              Built by collectors, for collectors & players alike.<br />
              We strive to provide the community with the best selection of products, at the best price! We hope you enjoy!<br /><br />
              <b>P.S. BLESS THE PULLS!!!</b>
            </p>
          </div>
          <div>
            <h3 className="footer-title">Follow us</h3>
            <ul>
              <li>
                <FaInstagram style={{ color: "#7d4054ff" }} /> Instagram
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-langs">
            <select>
              <option>Egypt (EGP ج.م)</option>
            </select>
            <select>
              <option>English EN</option>
            </select>
          </div>
          <button className="footer-follow">Follow on shop</button>
          <div className="footer-payments">
            {/* Add payment icons as needed */}
            <span>💳</span> <span>💳</span> <span>💳</span>
          </div>
        </div>
        <div className="footer-copyright">
          © 2025, <a href="#">Egy Poke Powered by Shopify</a>
        </div>
        <div className="footer-rating">
          <span style={{color: "#a78bfa"}}>★ 4.7</span> out of 5 stars based on 795 reviews <span style={{color: "#a78bfa"}}>✔</span>
        </div>
      </div>
    </footer>
  );
}