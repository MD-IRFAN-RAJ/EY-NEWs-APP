// import React, { useState } from "react";
// import PropTypes from "prop-types";
// import { login ,verifyToken} from "../services/authService";

// const Login = ({ setToken }) => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState(""); // For showing errors

// const handleSubmit = async (e) => {
//   e.preventDefault();

//   try {
//     const { data } = await login({ email, password }); // Send plaintext password
//     console.log("Login successful:", data); // Debugging
//     setToken(data.token);
//     localStorage.setItem("token", data.token);
//     window.location.href = "/home"; // Redirect to home page
//   } catch (error) {
//     console.error(
//       "Login failed:",
//       error.response?.data?.message || "Unknown error"
//     );
//     setError(error.response?.data?.message || "Login failed.");
//   }
// };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-100">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-black p-8 rounded-lg shadow-md w-full max-w-sm"
//       >
//         <h2 className="text-2xl font-bold text-center mb-6 text-gray-700">
//           Login
//         </h2>
//         {error && <div className="text-red-500 mb-4">{error}</div>}{" "}
//         {/* Show error if login fails */}
//         <input
//           type="email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           placeholder="Email"
//           required
//           className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//         />
//         <input
//           type="password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           placeholder="Password"
//           required
//           className="w-full p-3 mb-6 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//         />
//         <button
//           type="submit"
//           className="w-full p-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
//         >
//           Login
//         </button>
//       </form>
//     </div>
//   );
// };

// Login.propTypes = {
//   setToken: PropTypes.func.isRequired,
// };

// export default Login;


import React, { useState } from "react";
import PropTypes from "prop-types";
import { login, verifyToken } from "../services/authService";
import "./Login.css"; // We'll create this CSS file

const Login = ({ setToken }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const { data } = await login({ email, password });
      console.log("Login successful:", data);
      setToken(data.token);
      localStorage.setItem("token", data.token);
      window.location.href = "/home";
    } catch (error) {
      console.error(
        "Login failed:",
        error.response?.data?.message || "Unknown error"
      );
      setError(error.response?.data?.message || "Login failed.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="background-animation">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>
      
      <div className="login-card">
        <div className="card-header">
          <div className="logo">
            <i className="fas fa-microchip"></i>
            <span>QUANTUM ACCESS</span>
          </div>
          <h2>Secure Access</h2>
          <p>Enter the digital realm with enhanced security</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && <div className="error-message">{error}</div>}
          
          <div className="input-group">
            <label htmlFor="email">Email address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
            <i className="input-icon fas fa-envelope"></i>
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
            <i className="input-icon fas fa-lock"></i>
          </div>

          <div className="options">
            <div className="remember">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Remember me</label>
            </div>
            <a href="#" className="forgot">Forgot password?</a>
          </div>

          <button 
            type="submit" 
            className={`login-btn ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <div className="spinner"></div>
                AUTHENTICATING...
              </>
            ) : (
              'LOGIN'
            )}
          </button>
        </form>

        <div className="divider">
          <span>or continue with</span>
        </div>

        <div className="social-login">
          <button className="social-btn">
            <i className="fab fa-google"></i>
          </button>
          <button className="social-btn">
            <i className="fab fa-apple"></i>
          </button>
          <button className="social-btn">
            <i className="fab fa-microsoft"></i>
          </button>
        </div>
      </div>

      <div className="news-panel">
        <h3>Global Headlines</h3>
        
        <div className="news-item">
          <h4>Tech Giants Unveil Quantum Computing Breakthrough</h4>
          <p>A new era of computation dawns as leading tech firms announce a major leap in quantum processing power.</p>
        </div>
        
        <div className="news-item">
          <h4>Geopolitical Tensions Rise in the South China Sea</h4>
          <p>Naval presence increases as diplomatic talks stall, raising concerns over regional stability.</p>
        </div>
        
        <div className="news-item">
          <h4>Breakthrough in AI-Powered Drug Discovery</h4>
          <p>Scientists use artificial intelligence to identify potential new medicines at an unprecedented speed.</p>
        </div>
        
        <div className="news-highlight">
          <h4>LATEST</h4>
          <p>GLOBAL MARKETS SURGE ON POSITIVE ECONOMIC DATA</p>
        </div>
      </div>
    </div>
  );
};

Login.propTypes = {
  setToken: PropTypes.func.isRequired,
};

export default Login;