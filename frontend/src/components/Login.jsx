// acadian/frontend/src/components/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Allowed emails for login
  const allowedEmails = [
    "mb5098@srmist.trichy.edu.in",
    "sb5019@srmist.trichy.edu.in"
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!allowedEmails.includes(email)) {
      setError("Invalid email. Use: mb5098@srmist.trichy.edu.in or sb5019@srmist.trichy.edu.in");
      setLoading(false);
      return;
    }

    if (password !== "srmist@2026") {
      setError("Password: srmist@2026");
      setLoading(false);
      return;
    }

    localStorage.setItem("email", email);
    setLoading(false);
    navigate("/dashboard");
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setError("");

    // Validate email (SRM format)
    const srmRegex = /@srmist\.trichy\.edu\.in$/i;
    if (!srmRegex.test(email)) {
      setError("Email must end with @srmist.trichy.edu.in");
      return;
    }

    // Validate password match
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    // Check if already registered
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find(u => u.email === email)) {
      setError("Email already registered");
      return;
    }

    // Add new user
    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("email", email);

    setError("✅ Signup successful! Redirecting...");
    setTimeout(() => navigate("/dashboard"), 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <img
            src="/acadian-logo.png"
            alt="Acadian"
            className="h-24 mx-auto mb-4 hover:scale-110 transition-transform duration-300"
            onError={(e) => e.target.src = "https://via.placeholder.com/96x96/4F46E5/FFFFFF?text=A"}
          />
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Acadian
          </h1>
          <p className="text-lg font-semibold text-gray-700 mt-1">
            Predict. Prevent. Propel Student Success 
          </p>
        </div>

        {/* Login/Signup Card */}
        <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl border border-white/50 p-8">
          {/* Tab Switch */}
          <div className="flex mb-6">
            <button
              onClick={() => setIsSignup(false)}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
                !isSignup
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsSignup(true)}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
                isSignup
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Sign Up
            </button>
          </div>

          {!isSignup ? (
            /* LOGIN FORM - SIMPLIFIED */
            <form onSubmit={handleLogin} className="space-y-6">
              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email ID *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none transition-all duration-300 hover:shadow-lg text-lg"
                  placeholder="@srmist.trichy.edu.in"
                  disabled={loading}
                  required
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Password *
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none transition-all duration-300 hover:shadow-lg text-lg"
                  placeholder="Minimum 8 characters"
                  disabled={loading}
                  required
                />
              </div>

              {/* Error */}
              {error && (
                <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 animate-bounce">
                  <p className="text-sm text-red-800 font-medium">{error}</p>
                </div>
              )}

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className={`group w-full py-4 rounded-2xl font-bold text-lg text-white transition-all duration-300 transform hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed ${
                  loading
                    ? "bg-gray-400 shadow-none"
                    : "bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 shadow-xl"
                }`}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-6 w-6 inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Signing in...
                  </>
                ) : (
                  "Login"
                )}
              </button>
            </form>
          ) : (
            /* SIGNUP FORM - SIMPLIFIED */
            <form onSubmit={handleSignup} className="space-y-6">
              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  SRM Email ID *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none transition-all duration-300 hover:shadow-lg text-lg"
                  placeholder="yourid@srmist.trichy.edu.in"
                  required
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Password *
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none transition-all duration-300 hover:shadow-lg text-lg"
                  placeholder="Minimum 8 characters"
                  required
                />
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Confirm Password *
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none transition-all duration-300 hover:shadow-lg text-lg"
                  placeholder="Re-enter password"
                  required
                />
              </div>

              {/* Error */}
              {error && (
                <div className={`border-2 rounded-xl p-4 animate-bounce ${
                  error.includes("✅") 
                    ? "bg-green-50 border-green-200" 
                    : "bg-red-50 border-red-200"
                }`}>
                  <p className={`text-sm font-medium ${
                    error.includes("✅") ? "text-green-800" : "text-red-800"
                  }`}>
                    {error}
                  </p>
                </div>
              )}

              {/* Signup Button */}
              <button
                type="submit"
                disabled={loading}
                className={`group w-full py-4 rounded-2xl font-bold text-lg text-white transition-all duration-300 transform hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed ${
                  loading
                    ? "bg-gray-400 shadow-none"
                    : "bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 shadow-xl"
                }`}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-6 w-6 inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Creating Account...
                  </>
                ) : (
                  "Sign Up"
                )}
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}