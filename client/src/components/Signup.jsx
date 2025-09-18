// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { login,verifyToken,signup } from "../services/authService";

// const Signup = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//   });
//   const [errorMessage, setErrorMessage] = useState("");
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const handleChange = (e) =>
//     setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setErrorMessage("");
//     setLoading(true);

//     if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
//       setErrorMessage("Please enter a valid email address.");
//       setLoading(false);
//       return;
//     }
//     if (formData.password.length < 6) {
//       setErrorMessage("Password must be at least 6 characters long.");
//       setLoading(false);
//       return;
//     }

//     try {
//       await signup(formData);
//       alert("Signup successful!");
//       navigate("/login");
//     } catch (error) {
//       setErrorMessage(error.response?.data?.message || "Signup failed.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="container flex items-center justify-center min-h-screen bg-gray-100">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-black p-8 rounded-lg shadow-md w-full max-w-sm"
//       >
//         <h2 className="text-center mb-4 text-white">Signup</h2>
//         {errorMessage && <p className="text-red-500 mb-3">{errorMessage}</p>}
//         <div className="mb-3">
//           <label htmlFor="name" className="block text-gray-400 mb-1">
//             Name
//           </label>
//           <input
//             id="name"
//             name="name"
//             onChange={handleChange}
//             placeholder="Name"
//             required
//             className="form-control"
//           />
//         </div>
//         <div className="mb-3">
//           <label htmlFor="email" className="block text-gray-400 mb-1">
//             Email
//           </label>
//           <input
//             id="email"
//             name="email"
//             onChange={handleChange}
//             placeholder="Email"
//             required
//             className="form-control"
//           />
//         </div>
//         <div className="mb-3">
//           <label htmlFor="password" className="block text-gray-400 mb-1">
//             Password
//           </label>
//           <input
//             id="password"
//             name="password"
//             type="password"
//             onChange={handleChange}
//             placeholder="Password"
//             required
//             className="form-control"
//           />
//         </div>
//         <button
//           type="submit"
//           className="btn btn-primary w-100"
//           disabled={loading}
//         >
//           {loading ? "Signing up..." : "Signup"}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Signup;



import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signup } from "../services/authService";
import "./Signup.css"; // We'll create this CSS file

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setLoading(true);

    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      setErrorMessage("Please enter a valid email address.");
      setLoading(false);
      return;
    }
    if (formData.password.length < 6) {
      setErrorMessage("Password must be at least 6 characters long.");
      setLoading(false);
      return;
    }

    try {
      await signup(formData);
      alert("Signup successful!");
      navigate("/login");
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Signup failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-background">
        <div className="auth-stars"></div>
        <div className="auth-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>
      
      <div className="auth-card">
        <div className="auth-header">
          <h2 className="auth-title">Create Account</h2>
          <p className="auth-subtitle">Join ChitChat World News today</p>
        </div>
        
        <form onSubmit={handleSubmit} className="auth-form">
          {errorMessage && <div className="auth-error">{errorMessage}</div>}
          
          <div className="form-group">
            <label htmlFor="name" className="form-label">
              <i className="fas fa-user"></i> Full Name
            </label>
            <input
              id="name"
              name="name"
              onChange={handleChange}
              placeholder="Enter your full name"
              required
              className="form-input"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              <i className="fas fa-envelope"></i> Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="form-input"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password" className="form-label">
              <i className="fas fa-lock"></i> Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              onChange={handleChange}
              placeholder="Create a password (min. 6 characters)"
              required
              className="form-input"
            />
          </div>
          
          <button
            type="submit"
            className={`auth-button ${loading ? 'loading' : ''}`}
            disabled={loading}
          >
            {loading ? (
              <>
                <i className="fas fa-spinner fa-spin"></i> Creating Account...
              </>
            ) : (
              <>
                <i className="fas fa-user-plus"></i> Sign Up
              </>
            )}
          </button>
        </form>
        
        <div className="auth-footer">
          <p>Already have an account? <span className="auth-link" onClick={() => navigate("/login")}>Login here</span></p>
        </div>
      </div>
    </div>
  );
};

export default Signup;