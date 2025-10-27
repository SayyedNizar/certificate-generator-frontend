import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Eye, EyeOff } from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!formData.role) {
      setError("Please select a role.");
      setLoading(false);
      return;
    }

    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/register`, formData);
      toast.success("🎉 Registration successful! Redirecting to login...", {
        position: "top-center",
        autoClose: 3000,
        theme: "colored",
      });

      setTimeout(() => navigate("/login"), 3000);
    } catch (err) {
      console.error("Registration failed:", err);
      if (err.response && err.response.data) {
        setError(err.response.data.message || "Registration failed. Please try again.");
      } else {
        setError("Server issue or email already in use. Try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-green-50 to-teal-100 relative overflow-hidden">
      {/* Floating glow circles for background depth */}
      <div className="absolute w-72 h-72 bg-green-300 rounded-full blur-3xl opacity-30 top-10 left-10 animate-pulse"></div>
      <div className="absolute w-72 h-72 bg-blue-300 rounded-full blur-3xl opacity-30 bottom-10 right-10 animate-pulse delay-1000"></div>

      <div className="flex flex-col md:flex-row bg-white/60 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/30 max-w-5xl w-full m-6">
        
        {/* Left side - Illustration and Project Message */}
        <div className="hidden md:flex flex-col justify-center items-center bg-gradient-to-br from-blue-400 to-teal-500 text-white w-1/2 p-10 space-y-4">
          <h2 className="text-4xl font-extrabold drop-shadow-lg text-center">
            Generate Certificates with Ease 🎓
          </h2>
          <p className="text-lg font-medium opacity-90 text-center">
            Join our platform to create, manage, and deliver verified course completion certificates 
            — empowering both learners and instructors.
          </p>
          <img
            src="https://cdn-icons-png.flaticon.com/512/4727/4727492.png"
            alt="Certificate Illustration"
            className="w-44 drop-shadow-lg mt-3"
          />
        </div>

        {/* Right side - Registration form */}
        <div className="w-full md:w-1/2 p-8 sm:p-10">
          <h2 className="text-3xl font-bold text-green-800 mb-4 text-center">Create Your Account</h2>
          <p className="text-center text-green-700 mb-6">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-green-900 underline hover:text-green-700">
              Sign in
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div className="animate-fade-in-up" style={{ animationDelay: "100ms" }}>
              <label className="block text-sm font-semibold text-green-800 mb-1">Full Name</label>
              <input
                name="name"
                type="text"
                required
                placeholder="Enter your full name"
                className="w-full px-4 py-3 rounded-xl border border-green-300 bg-white focus:border-green-500 focus:ring-2 focus:ring-green-300 outline-none shadow-md placeholder-green-400"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            {/* Email */}
            <div className="animate-fade-in-up" style={{ animationDelay: "200ms" }}>
              <label className="block text-sm font-semibold text-green-800 mb-1">Email Address</label>
              <input
                name="email"
                type="email"
                required
                placeholder="example@email.com"
                className="w-full px-4 py-3 rounded-xl border border-green-300 bg-white focus:border-green-500 focus:ring-2 focus:ring-green-300 outline-none shadow-md placeholder-green-400"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            {/* Password */}
            <div className="relative animate-fade-in-up" style={{ animationDelay: "300ms" }}>
              <label className="block text-sm font-semibold text-green-800 mb-1">Password</label>
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                required
                placeholder="Enter your password"
                className="w-full px-4 py-3 rounded-xl border border-green-300 bg-white focus:border-green-500 focus:ring-2 focus:ring-green-300 outline-none shadow-md placeholder-green-400"
                value={formData.password}
                onChange={handleChange}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-9 text-green-700 hover:text-green-900"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* Role */}
            <div className="animate-fade-in-up" style={{ animationDelay: "400ms" }}>
              <label className="block text-sm font-semibold text-green-800 mb-1">Select Role</label>
              <select
                name="role"
                required
                className="w-full px-4 py-3 rounded-xl border border-green-300 bg-white focus:border-green-500 focus:ring-2 focus:ring-green-300 outline-none shadow-md"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="" disabled>
                  Choose your role
                </option>
                <option value="STUDENT">Student</option>
                <option value="INSTRUCTOR">Instructor</option>
              </select>
            </div>

            {/* Error Message */}
            {error && (
              <p className="text-center text-sm text-red-600 font-medium bg-red-50 py-2 rounded-lg border border-red-200 animate-fade-in-up">
                {error}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-4 bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all duration-300 active:scale-95 disabled:opacity-50"
            >
              {loading ? "Creating Account..." : "Register Now"}
            </button>
          </form>
        </div>
      </div>

      {/* Toast notification container */}
      <ToastContainer />

      {/* Animation Styles */}
      <style>
        {`
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in-up {
            animation: fadeInUp 0.6s ease-in-out both;
          }
        `}
      </style>
    </div>
  );
};

export default RegisterPage;
