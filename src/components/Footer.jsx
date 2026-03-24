import "./Footer.css";
import { FaInstagram, FaFacebook, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Quick Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/About">About</a></li>
            <li><a href="/Contact">Contact Us</a></li>
            <li><a href="/Projects">Explore</a></li>
          </ul>
        </div>

        {/* Support */}
        <div className="footer-section">
          <h4>Support</h4>
          <p><strong>Email:</strong> <a href="mailto:support@pixora.com">support@pixora.com</a></p>
          <p><strong>Phone:</strong> <a href="tel:+919523410003">+91 95234 10003</a></p>
          <p><strong>Address:</strong> 411015 Diamond City, Pune</p>
          <p><strong>Coordinates:</strong> 18.6166° N, 73.8724° E</p>
        </div>

        {/* Connect */}
        <div className="footer-section">
          <h4>Connect With Us</h4>
          <div className="social-icons">
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <FaFacebook />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2025 Pixora. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
