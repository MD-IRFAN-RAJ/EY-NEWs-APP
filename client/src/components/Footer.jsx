// import React from "react";

// function Footer() {
//   return (
//     <footer className="footer  w-full left-0 bottom-0 flex justify-center items-center">
//       Copyright &copy; 2024 : 
//       <br />
//       Build by Md Irfan Raj
//     </footer>
//   );
// }

// export default Footer;



import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3 className="footer-title">ChitChat World News</h3>
          <p className="footer-description">
            Your gateway to global conversations and breaking news from around the world.
          </p>
          <div className="social-links">
            <a href="#" className="social-link">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" className="social-link">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#" className="social-link">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#" className="social-link">
              <i className="fab fa-linkedin-in"></i>
            </a>
          </div>
        </div>
        
        <div className="footer-section">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><a href="#">Home</a></li>
            <li><a href="#">Trending</a></li>
            <li><a href="#">Politics</a></li>
            <li><a href="#">Technology</a></li>
            <li><a href="#">Entertainment</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4 className="footer-heading">Company</h4>
          <ul className="footer-links">
            <li><a href="#">About Us</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4 className="footer-heading">Newsletter</h4>
          <p className="footer-newsletter-text">
            Subscribe to our newsletter for the latest news and updates.
          </p>
          <div className="newsletter-form">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="newsletter-input"
            />
            <button className="newsletter-btn">
              <i className="fas fa-paper-plane"></i>
            </button>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p className="copyright">
            Copyright &copy; 2024 ChitChat World News. All rights reserved.
          </p>
          <p className="credits">
            Build by <span className="highlight">Md Irfan Raj</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;